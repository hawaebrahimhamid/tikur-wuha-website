"""Secure, idempotent document ingestion pipeline for the TWWD RAG knowledge base."""

from __future__ import annotations

import argparse
from collections.abc import Sequence
from dataclasses import dataclass
import hashlib
import logging
import math
from pathlib import Path, PurePosixPath, PureWindowsPath
import posixpath
from typing import Any, Literal
import uuid

from sqlalchemy import delete, func, select
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session

from app.db.models import Document, DocumentChunk
from app.db.session import DatabaseNotConfiguredError, get_session_factory
from app.services.chunking import (
    ChunkingConfig,
    DocumentChunkData,
    chunk_markdown_document,
    extract_document_title,
)
from app.services.embeddings import (
    REQUIRED_EMBEDDING_DIMENSIONS,
    ChunkEmbeddingResult,
    EmbeddingError,
    GeminiEmbeddingService,
)

logger = logging.getLogger("twwd.ingestion")

BACKEND_DIR = Path(__file__).resolve().parents[2]
DEFAULT_KNOWLEDGE_BASE_DIR = BACKEND_DIR / "knowledge_base"
MAX_SOURCE_PATH_LENGTH = 500
APPROVED_KNOWLEDGE_BASE_FILES: tuple[str, ...] = (
    "company_profile.md",
    "contact.md",
    "equipment.md",
    "leadership.md",
    "projects.md",
    "services.md",
    "testimonials.md",
)


class IngestionError(RuntimeError):
    """Base error raised when document ingestion cannot complete safely."""


class IngestionValidationError(IngestionError, ValueError):
    """Raised when source files, paths, chunks, or vector payloads fail validation."""


class IngestionEmbeddingError(IngestionError):
    """Raised when the Gemini embedding service fails during ingestion."""


class IngestionDatabaseError(IngestionError):
    """Raised when a PostgreSQL/SQLAlchemy transaction fails and is rolled back."""


@dataclass(frozen=True, slots=True)
class DocumentIngestionResult:
    """Outcome summary for a single ingested knowledge-base Markdown file."""

    source_path: str
    title: str
    content_hash: str
    status: Literal["created", "updated", "skipped"]
    version: int
    chunk_count: int
    document_id: uuid.UUID


@dataclass(frozen=True, slots=True)
class IngestionSummary:
    """Aggregate summary for a multi-document ingestion run."""

    total_documents: int
    created: int
    updated: int
    skipped: int
    total_chunks: int
    results: tuple[DocumentIngestionResult, ...]


def compute_content_hash(content: str) -> str:
    """Compute a deterministic 64-character SHA-256 hex digest using LF-normalized UTF-8."""
    normalized = content.replace("\r\n", "\n")
    return hashlib.sha256(normalized.encode("utf-8")).hexdigest()


def validate_source_path(source_path: str) -> str:
    """
    Validate that `source_path` is a safe, normalized POSIX-relative Markdown path.

    Rejects empty strings, surrounding whitespace, control characters, backslashes,
    Windows drive paths, absolute/UNC paths, `.` / `..` segments, unnormalized
    slashes, and non-Markdown paths.
    """
    if not isinstance(source_path, str) or not source_path or not source_path.strip():
        raise IngestionValidationError("source_path must not be empty.")

    if source_path != source_path.strip():
        raise IngestionValidationError(
            "source_path must not contain leading or trailing whitespace."
        )

    if any(ord(ch) < 32 or ord(ch) == 127 for ch in source_path):
        raise IngestionValidationError(
            "source_path must not contain control characters."
        )

    if len(source_path) > MAX_SOURCE_PATH_LENGTH:
        raise IngestionValidationError(
            f"source_path exceeds maximum length of {MAX_SOURCE_PATH_LENGTH} characters."
        )

    if "\\" in source_path:
        raise IngestionValidationError(
            f"source_path must use normalized '/' separators: {source_path}"
        )

    if PureWindowsPath(source_path).drive or ":" in source_path:
        raise IngestionValidationError(
            f"Windows drive paths and colons are not allowed in source_path: {source_path}"
        )

    if source_path.startswith("/") or PurePosixPath(source_path).is_absolute():
        raise IngestionValidationError(
            f"Absolute paths are not allowed in source_path: {source_path}"
        )

    parts = source_path.split("/")
    if any(part == ".." for part in parts):
        raise IngestionValidationError(
            f"Path traversal ('..') is not allowed in source_path: {source_path}"
        )

    if any(part in ("", ".") for part in parts) or posixpath.normpath(source_path) != source_path:
        raise IngestionValidationError(
            f"source_path must be a normalized relative path: {source_path}"
        )

    posix_path = PurePosixPath(source_path)
    if posix_path.suffix.lower() != ".md" or posix_path.stem in ("", ".", ".."):
        raise IngestionValidationError(
            f"source_path must reference a Markdown (.md) file: {source_path}"
        )

    return source_path


def resolve_safe_source_path(file_path: Path, *, base_dir: Path) -> tuple[Path, str]:
    """
    Validate that `file_path` is an existing Markdown file inside `base_dir`
    and return `(resolved_path, posix_relative_source_path)`.
    """
    resolved_base = base_dir.resolve()
    resolved_file = file_path.resolve()

    try:
        rel_path = resolved_file.relative_to(resolved_base).as_posix()
    except ValueError as exc:
        raise IngestionValidationError(
            f"Refusing to ingest file outside base directory: {file_path.name}"
        ) from exc

    if not resolved_file.exists() or not resolved_file.is_file():
        raise IngestionValidationError(f"Knowledge-base file not found: {rel_path}")

    if resolved_file.suffix.lower() != ".md":
        raise IngestionValidationError(
            f"Only Markdown (.md) knowledge-base files are supported: {rel_path}"
        )

    rel_path = validate_source_path(rel_path)
    return resolved_file, rel_path


def _resolve_approved_file(candidate: Path, *, resolved_kb: Path) -> Path | None:
    """
    Resolve `candidate` and verify it stays inside `resolved_kb`.

    Rejects symlinks that resolve outside `resolved_kb` even if their target
    still resides inside `base_dir`.
    """
    if not candidate.is_symlink() and not candidate.exists():
        return None

    resolved_candidate = candidate.resolve()
    try:
        resolved_candidate.relative_to(resolved_kb)
    except ValueError as exc:
        raise IngestionValidationError(
            "Refusing to ingest file resolving outside knowledge-base directory: "
            f"{candidate.name}"
        ) from exc

    if not resolved_candidate.exists() or not resolved_candidate.is_file():
        return None

    if resolved_candidate.suffix.lower() != ".md":
        raise IngestionValidationError(
            "Only Markdown (.md) knowledge-base files are supported: "
            f"{candidate.name}"
        )

    return resolved_candidate


def discover_approved_knowledge_files(
    knowledge_base_dir: Path = DEFAULT_KNOWLEDGE_BASE_DIR,
    *,
    base_dir: Path = BACKEND_DIR,
    require_all_approved: bool = True,
) -> list[Path]:
    """
    Locate approved knowledge-base Markdown files inside `knowledge_base_dir`.

    When `require_all_approved=True`, verifies all seven canonical TWWD files exist.
    """
    if not knowledge_base_dir.exists() or not knowledge_base_dir.is_dir():
        raise IngestionValidationError(
            f"Knowledge-base directory does not exist: {knowledge_base_dir}"
        )

    resolved_kb = knowledge_base_dir.resolve()
    resolved_base = base_dir.resolve()
    try:
        resolved_kb.relative_to(resolved_base)
    except ValueError as exc:
        raise IngestionValidationError(
            "Knowledge-base directory must reside inside base_dir."
        ) from exc

    if require_all_approved:
        files: list[Path] = []
        missing: list[str] = []
        for filename in APPROVED_KNOWLEDGE_BASE_FILES:
            candidate = resolved_kb / filename
            resolved_candidate = _resolve_approved_file(
                candidate,
                resolved_kb=resolved_kb,
            )
            if resolved_candidate is None:
                missing.append(filename)
            else:
                files.append(resolved_candidate)
        if missing:
            raise IngestionValidationError(
                f"Missing approved knowledge-base file(s): {', '.join(missing)}"
            )
        return files

    discovered: list[Path] = []
    for candidate in sorted(resolved_kb.glob("*.md")):
        resolved_candidate = _resolve_approved_file(
            candidate,
            resolved_kb=resolved_kb,
        )
        if resolved_candidate is not None:
            discovered.append(resolved_candidate)
    if not discovered:
        raise IngestionValidationError(
            f"No Markdown (.md) files found in {knowledge_base_dir}"
        )
    return discovered


def _validate_embedded_chunks(
    chunks: Sequence[DocumentChunkData],
    embedded_chunks: Sequence[ChunkEmbeddingResult],
) -> None:
    """Verify 1-to-1 chunk alignment, 768-dim length, and finite float values."""
    if len(embedded_chunks) != len(chunks):
        raise IngestionValidationError(
            f"Embedding count mismatch: expected {len(chunks)}, got {len(embedded_chunks)}."
        )

    for idx, (chunk, embedded) in enumerate(zip(chunks, embedded_chunks)):
        if embedded.chunk.chunk_index != idx or chunk.chunk_index != idx:
            raise IngestionValidationError(
                f"Chunk index sequence mismatch at position {idx}."
            )
        vector = embedded.embedding
        if len(vector) != REQUIRED_EMBEDDING_DIMENSIONS:
            raise IngestionValidationError(
                f"Chunk {idx} embedding has {len(vector)} dimensions; "
                f"expected {REQUIRED_EMBEDDING_DIMENSIONS}."
            )
        if not all(isinstance(v, (int, float)) and math.isfinite(float(v)) for v in vector):
            raise IngestionValidationError(
                f"Chunk {idx} embedding contains non-finite or non-numeric values."
            )


def _build_document_metadata(
    *,
    source_path: str,
    chunks: Sequence[DocumentChunkData],
    embedding_model: str,
) -> dict[str, Any]:
    languages: list[str] = []
    for chunk in chunks:
        for lang in chunk.metadata.get("languages", []):
            if lang not in languages:
                languages.append(lang)

    return {
        "source_path": source_path,
        "chunk_count": len(chunks),
        "total_tokens": sum(c.token_count for c in chunks),
        "languages": languages,
        "embedding_model": embedding_model,
        "embedding_dimensions": REQUIRED_EMBEDDING_DIMENSIONS,
    }


def _build_chunk_metadata(
    chunk: DocumentChunkData,
    *,
    content_hash: str,
    document_version: int,
    embedding_model: str,
) -> dict[str, Any]:
    metadata = dict(chunk.metadata)
    metadata["content_hash"] = content_hash
    metadata["document_version"] = document_version
    metadata["embedding_model"] = embedding_model
    metadata["embedding_dimensions"] = REQUIRED_EMBEDDING_DIMENSIONS
    return metadata


def ingest_document(
    db: Session,
    *,
    source_path: str,
    content: str,
    embedding_service: GeminiEmbeddingService,
    chunking_config: ChunkingConfig | None = None,
    force: bool = False,
) -> DocumentIngestionResult:
    """
    Ingest a single Markdown document string into PostgreSQL idempotently.

    - Skips embedding & DB writes if `source_path` already exists with identical
      `content_hash` and stored chunks (unless `force=True`).
    - Generates chunks and 768-dim Gemini embeddings *before* mutating the database.
    - Persists `Document` and `DocumentChunk` rows inside a single transaction and
      rolls back on any database error.
    """
    source_path = validate_source_path(source_path)
    if not isinstance(content, str) or not content.strip():
        raise IngestionValidationError(f"Document content is empty: {source_path}")

    normalized_content = content.replace("\r\n", "\n")
    content_hash = compute_content_hash(normalized_content)
    if len(content_hash) != 64:
        raise IngestionValidationError("Computed SHA-256 content_hash must be 64 characters.")

    fallback_title = Path(source_path).stem.replace("_", " ").title()
    title = extract_document_title(normalized_content, fallback_title=fallback_title)

    # Check existing record first to skip unchanged documents without calling Gemini.
    existing: Document | None = db.execute(
        select(Document).where(Document.source_path == source_path)
    ).scalar_one_or_none()

    if existing is not None and not force and existing.content_hash == content_hash:
        existing_chunk_count = db.execute(
            select(func.count(DocumentChunk.id)).where(
                DocumentChunk.document_id == existing.id
            )
        ).scalar_one()
        if existing_chunk_count > 0:
            logger.info(
                "Skipping unchanged document: source_path=%s version=%d chunks=%d",
                source_path,
                existing.version,
                existing_chunk_count,
            )
            return DocumentIngestionResult(
                source_path=source_path,
                title=existing.title,
                content_hash=existing.content_hash,
                status="skipped",
                version=existing.version,
                chunk_count=int(existing_chunk_count),
                document_id=existing.id,
            )

    chunks = chunk_markdown_document(
        normalized_content,
        source_path=source_path,
        title=title,
        config=chunking_config,
    )
    if not chunks:
        raise IngestionValidationError(
            f"Document produced zero searchable chunks: {source_path}"
        )

    try:
        embedded_chunks = embedding_service.embed_chunks(chunks)
    except EmbeddingError as exc:
        logger.error(
            "Embedding failed during ingestion of %s: %s",
            source_path,
            type(exc).__name__,
        )
        raise IngestionEmbeddingError(
            f"Failed to generate embeddings for {source_path}: {exc}"
        ) from exc

    _validate_embedded_chunks(chunks, embedded_chunks)

    embedding_model = embedding_service.config.model
    doc_metadata = _build_document_metadata(
        source_path=source_path,
        chunks=chunks,
        embedding_model=embedding_model,
    )

    try:
        if existing is None:
            target_version = 1
            document_row = Document(
                source_path=source_path,
                title=title,
                content_hash=content_hash,
                version=target_version,
                doc_metadata=doc_metadata,
            )
            db.add(document_row)
            db.flush()  # Assigns document_row.id before creating child chunks.
            status_label: Literal["created", "updated"] = "created"
        else:
            target_version = existing.version + 1
            existing.title = title
            existing.content_hash = content_hash
            existing.version = target_version
            existing.doc_metadata = doc_metadata
            document_row = existing

            # Delete and flush previous chunks before inserting new chunk_index 0..N-1
            # so uq_document_chunks_document_id_chunk_index never collides.
            db.execute(
                delete(DocumentChunk).where(
                    DocumentChunk.document_id == document_row.id
                )
            )
            db.flush()
            status_label = "updated"

        for embedded in embedded_chunks:
            chunk = embedded.chunk
            db.add(
                DocumentChunk(
                    document_id=document_row.id,
                    chunk_index=chunk.chunk_index,
                    content=chunk.content,
                    chunk_metadata=_build_chunk_metadata(
                        chunk,
                        content_hash=content_hash,
                        document_version=target_version,
                        embedding_model=embedding_model,
                    ),
                    embedding=embedded.embedding,
                )
            )

        db.flush()
        db.refresh(document_row)
        db.commit()
    except SQLAlchemyError as exc:
        db.rollback()
        logger.error(
            "Database error during ingestion of %s (%s); rolled back transaction.",
            source_path,
            type(exc).__name__,
        )
        raise IngestionDatabaseError(
            f"Database transaction failed while ingesting {source_path}."
        ) from exc

    logger.info(
        "Ingested document: source_path=%s status=%s version=%d chunks=%d",
        source_path,
        status_label,
        document_row.version,
        len(embedded_chunks),
    )
    return DocumentIngestionResult(
        source_path=source_path,
        title=document_row.title,
        content_hash=document_row.content_hash,
        status=status_label,
        version=document_row.version,
        chunk_count=len(embedded_chunks),
        document_id=document_row.id,
    )


def ingest_file(
    db: Session,
    file_path: Path,
    *,
    base_dir: Path = BACKEND_DIR,
    embedding_service: GeminiEmbeddingService,
    chunking_config: ChunkingConfig | None = None,
    force: bool = False,
) -> DocumentIngestionResult:
    """Validate, read, chunk, embed, and persist one Markdown file inside `base_dir`."""
    resolved_file, rel_path = resolve_safe_source_path(file_path, base_dir=base_dir)
    try:
        content = resolved_file.read_text(encoding="utf-8")
    except UnicodeDecodeError as exc:
        raise IngestionValidationError(
            f"Knowledge-base file is not valid UTF-8: {rel_path}"
        ) from exc

    return ingest_document(
        db,
        source_path=rel_path,
        content=content,
        embedding_service=embedding_service,
        chunking_config=chunking_config,
        force=force,
    )


def ingest_files(
    db: Session,
    file_paths: Sequence[Path],
    *,
    base_dir: Path = BACKEND_DIR,
    embedding_service: GeminiEmbeddingService | None = None,
    chunking_config: ChunkingConfig | None = None,
    force: bool = False,
) -> IngestionSummary:
    """Ingest an explicit sequence of Markdown files, ensuring no duplicate paths."""
    if not file_paths:
        raise IngestionValidationError("At least one Markdown file is required.")

    seen_paths: set[str] = set()
    validated_files: list[Path] = []
    for path in file_paths:
        resolved_file, rel_path = resolve_safe_source_path(path, base_dir=base_dir)
        if rel_path in seen_paths:
            raise IngestionValidationError(
                f"Duplicate source_path in ingestion batch: {rel_path}"
            )
        seen_paths.add(rel_path)
        validated_files.append(resolved_file)

    active_embedder = embedding_service or GeminiEmbeddingService()
    results: list[DocumentIngestionResult] = []
    created = 0
    updated = 0
    skipped = 0
    total_chunks = 0

    for file_path in validated_files:
        outcome = ingest_file(
            db,
            file_path,
            base_dir=base_dir,
            embedding_service=active_embedder,
            chunking_config=chunking_config,
            force=force,
        )
        results.append(outcome)
        total_chunks += outcome.chunk_count
        if outcome.status == "created":
            created += 1
        elif outcome.status == "updated":
            updated += 1
        else:
            skipped += 1

    return IngestionSummary(
        total_documents=len(results),
        created=created,
        updated=updated,
        skipped=skipped,
        total_chunks=total_chunks,
        results=tuple(results),
    )


def ingest_knowledge_base(
    db: Session,
    *,
    knowledge_base_dir: Path = DEFAULT_KNOWLEDGE_BASE_DIR,
    base_dir: Path = BACKEND_DIR,
    embedding_service: GeminiEmbeddingService | None = None,
    chunking_config: ChunkingConfig | None = None,
    force: bool = False,
    require_all_approved: bool = True,
) -> IngestionSummary:
    """Ingest all approved TWWD Markdown documents from `knowledge_base_dir`."""
    files = discover_approved_knowledge_files(
        knowledge_base_dir,
        base_dir=base_dir,
        require_all_approved=require_all_approved,
    )
    return ingest_files(
        db,
        files,
        base_dir=base_dir,
        embedding_service=embedding_service,
        chunking_config=chunking_config,
        force=force,
    )


def _run_cli(argv: Sequence[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        description="Ingest TWWD approved Markdown knowledge-base files into PostgreSQL."
    )
    parser.add_argument(
        "--force",
        action="store_true",
        help="Re-embed and update all documents even when SHA-256 content_hash is unchanged.",
    )
    parser.add_argument(
        "--dry-run",
        action="store_true",
        help="Validate and chunk all approved files locally without calling Gemini or writing to DB.",
    )
    args = parser.parse_args(argv)

    logging.basicConfig(
        level=logging.INFO,
        format="%(asctime)s | %(levelname)s | %(name)s | %(message)s",
    )

    files = discover_approved_knowledge_files(
        DEFAULT_KNOWLEDGE_BASE_DIR,
        base_dir=BACKEND_DIR,
        require_all_approved=True,
    )

    if args.dry_run:
        total_chunks = 0
        for file_path in files:
            _, rel_path = resolve_safe_source_path(file_path, base_dir=BACKEND_DIR)
            text = file_path.read_text(encoding="utf-8").replace("\r\n", "\n")
            chunks = chunk_markdown_document(text, source_path=rel_path)
            total_chunks += len(chunks)
            print(f"[DRY-RUN] {rel_path}: hash={compute_content_hash(text)[:12]}... chunks={len(chunks)}")
        print(f"[DRY-RUN] Validated {len(files)} documents and {total_chunks} chunks.")
        return 0

    factory = get_session_factory()
    if factory is None:
        raise DatabaseNotConfiguredError("DATABASE_URL is not configured yet.")

    with factory() as db:
        summary = ingest_knowledge_base(db, force=args.force)

    print(
        f"Ingestion complete: total={summary.total_documents}, "
        f"created={summary.created}, updated={summary.updated}, "
        f"skipped={summary.skipped}, chunks={summary.total_chunks}"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(_run_cli())

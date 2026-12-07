"""Focused tests for the secure, idempotent RAG document ingestion pipeline."""

import logging
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import MagicMock

from google.genai import errors as genai_errors
import pytest
from sqlalchemy import select
from sqlalchemy.exc import OperationalError
from sqlalchemy.orm import Session

from app.db.models import Document, DocumentChunk
from app.services.chunking import DocumentChunkData
from app.services.embeddings import (
    REQUIRED_EMBEDDING_DIMENSIONS,
    ChunkEmbeddingResult,
    EmbeddingConfig,
    EmbeddingTaskType,
    GeminiEmbeddingService,
)
from app.services.ingestion import (
    APPROVED_KNOWLEDGE_BASE_FILES,
    BACKEND_DIR,
    DEFAULT_KNOWLEDGE_BASE_DIR,
    IngestionDatabaseError,
    IngestionEmbeddingError,
    IngestionValidationError,
    _build_chunk_metadata,
    _run_cli,
    compute_content_hash,
    discover_approved_knowledge_files,
    ingest_document,
    ingest_files,
    ingest_knowledge_base,
)


def _mock_embedding_client(seed_value: float = 0.05) -> MagicMock:
    """Create a mock google-genai client returning valid 768-dim vectors per batch."""
    client = MagicMock()

    def fake_embed_content(*, model: str, contents, config):
        items = [contents] if isinstance(contents, str) else list(contents)
        vectors = [
            [seed_value + (idx * 0.001)] * REQUIRED_EMBEDDING_DIMENSIONS
            for idx in range(len(items))
        ]
        return SimpleNamespace(
            embeddings=[SimpleNamespace(values=vec) for vec in vectors]
        )

    client.models.embed_content.side_effect = fake_embed_content
    return client


def test_ingest_all_seven_approved_knowledge_base_documents_and_metadata_consistency(
    sqlite_db: Session,
) -> None:
    mock_client = _mock_embedding_client()
    embedding_service = GeminiEmbeddingService(client=mock_client)

    summary = ingest_knowledge_base(
        sqlite_db,
        knowledge_base_dir=DEFAULT_KNOWLEDGE_BASE_DIR,
        base_dir=BACKEND_DIR,
        embedding_service=embedding_service,
    )

    assert summary.total_documents == 7
    assert summary.created == 7
    assert summary.updated == 0
    assert summary.skipped == 0
    assert summary.total_chunks == 38

    docs = sqlite_db.execute(
        select(Document).order_by(Document.source_path)
    ).scalars().all()
    assert len(docs) == 7
    assert tuple(Path(d.source_path).name for d in docs) == APPROVED_KNOWLEDGE_BASE_FILES

    for doc in docs:
        assert len(doc.content_hash) == 64
        assert doc.version == 1
        assert doc.doc_metadata["source_path"] == doc.source_path
        assert doc.doc_metadata["chunk_count"] == len(doc.chunks)
        assert doc.doc_metadata["embedding_model"] == "gemini-embedding-001"
        assert doc.doc_metadata["embedding_dimensions"] == 768
        assert [c.chunk_index for c in doc.chunks] == list(range(len(doc.chunks)))

        for chunk in doc.chunks:
            assert len(chunk.embedding) == 768
            assert chunk.chunk_metadata["source_path"] == doc.source_path
            assert chunk.chunk_metadata["document_title"] == doc.title
            assert chunk.chunk_metadata["content_hash"] == doc.content_hash
            assert chunk.chunk_metadata["document_version"] == doc.version
            assert chunk.chunk_metadata["embedding_model"] == "gemini-embedding-001"
            assert chunk.chunk_metadata["embedding_dimensions"] == 768


def test_duplicate_and_updated_ingestion_idempotency(
    sqlite_db: Session,
    tmp_path: Path,
) -> None:
    kb_dir = tmp_path / "knowledge_base"
    kb_dir.mkdir()
    doc_path = kb_dir / "sample.md"
    original_md = "# TWWD Sample\n\n## Capacity\n\nPRD rig rated depth is up to 750 m."
    doc_path.write_text(original_md, encoding="utf-8")

    mock_client = _mock_embedding_client(0.1)
    embedding_service = GeminiEmbeddingService(client=mock_client)

    first = ingest_files(
        sqlite_db,
        [doc_path],
        base_dir=tmp_path,
        embedding_service=embedding_service,
    )
    assert first.created == 1
    assert first.total_chunks == 1
    calls_after_first = mock_client.models.embed_content.call_count
    assert calls_after_first == 1

    # Second run with identical content must skip embedding calls and DB writes.
    second = ingest_files(
        sqlite_db,
        [doc_path],
        base_dir=tmp_path,
        embedding_service=embedding_service,
    )
    assert second.skipped == 1
    assert second.created == 0
    assert second.updated == 0
    assert second.results[0].version == 1
    assert mock_client.models.embed_content.call_count == calls_after_first

    # Modifying content must update the existing Document, increment version, and replace chunks.
    updated_md = (
        "# TWWD Sample Updated\n\n## Capacity\n\n"
        + " ".join(["PRD rig rated depth is up to 750 m while deepest well is 500 m."] * 32)
    )
    doc_path.write_text(updated_md, encoding="utf-8")

    third = ingest_files(
        sqlite_db,
        [doc_path],
        base_dir=tmp_path,
        embedding_service=embedding_service,
    )
    assert third.updated == 1
    assert third.results[0].version == 2
    assert third.results[0].content_hash == compute_content_hash(updated_md)
    assert third.results[0].chunk_count >= 2

    saved_doc = sqlite_db.execute(select(Document)).scalar_one()
    assert saved_doc.version == 2
    assert len(saved_doc.chunks) == third.results[0].chunk_count
    assert all(
        c.chunk_metadata["document_version"] == 2
        and c.chunk_metadata["content_hash"] == saved_doc.content_hash
        for c in saved_doc.chunks
    )

    # Duplicate path inside one batch must be rejected cleanly.
    with pytest.raises(IngestionValidationError, match="Duplicate source_path"):
        ingest_files(
            sqlite_db,
            [doc_path, doc_path],
            base_dir=tmp_path,
            embedding_service=embedding_service,
        )


def test_rejects_invalid_embedding_dimensions_without_db_writes(
    sqlite_db: Session,
) -> None:
    bad_embedder = MagicMock(spec=GeminiEmbeddingService)
    bad_embedder.config = EmbeddingConfig()

    def return_wrong_dims(chunks: list[DocumentChunkData]) -> list[ChunkEmbeddingResult]:
        return [
            ChunkEmbeddingResult(
                chunk=chunks[0],
                embedding=[0.1] * 512,  # invalid dimension (!= 768)
                model="gemini-embedding-001",
                dimensions=512,
                task_type=EmbeddingTaskType.RETRIEVAL_DOCUMENT,
            )
        ]

    bad_embedder.embed_chunks.side_effect = return_wrong_dims

    with pytest.raises(IngestionValidationError, match="expected 768"):
        ingest_document(
            sqlite_db,
            source_path="knowledge_base/bad_dims.md",
            content="# Title\n\n## Section\n\nValid body text.",
            embedding_service=bad_embedder,
        )

    assert sqlite_db.query(Document).count() == 0
    assert sqlite_db.query(DocumentChunk).count() == 0


def test_embedding_failure_preserves_existing_data_and_hides_secret(
    sqlite_db: Session,
    caplog: pytest.LogCaptureFixture,
) -> None:
    caplog.set_level(logging.ERROR, logger="twwd")
    secret = "AIzaTestSecretMustNotLeakInIngestionLogs"

    ok_service = GeminiEmbeddingService(client=_mock_embedding_client())
    ingest_document(
        sqlite_db,
        source_path="knowledge_base/stable.md",
        content="# Stable\n\n## Facts\n\nOriginal verified fact.",
        embedding_service=ok_service,
    )
    original_chunk_id = sqlite_db.execute(select(DocumentChunk.id)).scalar_one()

    failing_client = MagicMock()
    failing_client.models.embed_content.side_effect = genai_errors.ClientError(
        403,
        {"error": {"message": "Permission denied", "status": "PERMISSION_DENIED"}},
    )
    failing_service = GeminiEmbeddingService(client=failing_client, api_key=secret)

    with pytest.raises(IngestionEmbeddingError) as exc_info:
        ingest_document(
            sqlite_db,
            source_path="knowledge_base/stable.md",
            content="# Stable\n\n## Facts\n\nUpdated text that fails embedding.",
            embedding_service=failing_service,
        )

    assert secret not in str(exc_info.value)
    assert all(secret not in rec.getMessage() for rec in caplog.records)

    # Existing document and its original chunk must remain intact.
    doc = sqlite_db.execute(select(Document)).scalar_one()
    assert doc.version == 1
    assert sqlite_db.execute(select(DocumentChunk.id)).scalar_one() == original_chunk_id


def test_database_failure_rolls_back_transaction_cleanly(
    sqlite_db: Session,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    embedding_service = GeminiEmbeddingService(client=_mock_embedding_client())

    def raise_commit_error() -> None:
        raise OperationalError("COMMIT", {}, Exception("simulated DB failure"))

    rollback_spy = MagicMock(wraps=sqlite_db.rollback)
    monkeypatch.setattr(sqlite_db, "commit", raise_commit_error)
    monkeypatch.setattr(sqlite_db, "rollback", rollback_spy)

    with pytest.raises(IngestionDatabaseError, match="Database transaction failed"):
        ingest_document(
            sqlite_db,
            source_path="knowledge_base/rollback_test.md",
            content="# Rollback Test\n\n## Section\n\nBody text.",
            embedding_service=embedding_service,
        )

    assert rollback_spy.call_count == 1
    assert sqlite_db.query(Document).count() == 0
    assert sqlite_db.query(DocumentChunk).count() == 0


def test_invalid_missing_and_unsafe_documents_rejected(
    sqlite_db: Session,
    tmp_path: Path,
) -> None:
    embedding_service = GeminiEmbeddingService(client=_mock_embedding_client())

    # Empty and heading-only documents
    with pytest.raises(IngestionValidationError):
        ingest_document(
            sqlite_db,
            source_path="knowledge_base/empty.md",
            content="   \n\n  ",
            embedding_service=embedding_service,
        )
    with pytest.raises(IngestionValidationError, match="zero searchable chunks"):
        ingest_document(
            sqlite_db,
            source_path="knowledge_base/heading_only.md",
            content="# Only a Heading\n\n## Empty",
            embedding_service=embedding_service,
        )

    # Missing file & path traversal outside base_dir & wrong suffix
    inside_dir = tmp_path / "repo"
    inside_dir.mkdir()
    outside_file = tmp_path / "outside.md"
    outside_file.write_text("# Outside\n\nSecret", encoding="utf-8")
    txt_file = inside_dir / "notes.txt"
    txt_file.write_text("Not markdown", encoding="utf-8")
    missing_file = inside_dir / "missing.md"

    with pytest.raises(IngestionValidationError, match="outside base directory"):
        ingest_files(
            sqlite_db,
            [outside_file],
            base_dir=inside_dir,
            embedding_service=embedding_service,
        )
    with pytest.raises(IngestionValidationError, match="not found"):
        ingest_files(
            sqlite_db,
            [missing_file],
            base_dir=inside_dir,
            embedding_service=embedding_service,
        )
    with pytest.raises(IngestionValidationError, match="Only Markdown"):
        ingest_files(
            sqlite_db,
            [txt_file],
            base_dir=inside_dir,
            embedding_service=embedding_service,
        )

    # Incomplete approved knowledge-base directory
    partial_kb = inside_dir / "knowledge_base"
    partial_kb.mkdir()
    (partial_kb / "company_profile.md").write_text("# Profile\n\nText.", encoding="utf-8")
    with pytest.raises(IngestionValidationError, match="Missing approved knowledge-base file"):
        ingest_knowledge_base(
            sqlite_db,
            knowledge_base_dir=partial_kb,
            base_dir=inside_dir,
            embedding_service=embedding_service,
        )


def test_cli_dry_run_validates_all_seven_approved_docs_without_db_or_api(
    capsys: pytest.CaptureFixture[str],
) -> None:
    exit_code = _run_cli(["--dry-run"])
    captured = capsys.readouterr().out
    assert exit_code == 0
    assert "[DRY-RUN] Validated 7 documents and 38 chunks." in captured


@pytest.mark.parametrize(
    "unsafe_source_path",
    [
        "",
        "   ",
        " knowledge_base/company_profile.md",
        "knowledge_base/company_profile.md ",
        "knowledge_base/bad\x00path.md",
        "/etc/passwd.md",
        "/knowledge_base/company_profile.md",
        "//server/share/company_profile.md",
        "C:\\knowledge_base\\company_profile.md",
        "C:/knowledge_base/company_profile.md",
        "C:company_profile.md",
        "file:///knowledge_base/company_profile.md",
        "knowledge_base\\company_profile.md",
        "../outside.md",
        "knowledge_base/../outside.md",
        "knowledge_base/sub/..",
        "./knowledge_base/company_profile.md",
        "knowledge_base/./company_profile.md",
        "knowledge_base//company_profile.md",
        "knowledge_base/company_profile.md/",
        "knowledge_base/notes.txt",
        "knowledge_base/no_extension",
        ".md",
        "knowledge_base/.md",
        "knowledge_base/..md",
        f"knowledge_base/{'a' * 500}.md",
    ],
)
def test_ingest_document_rejects_unsafe_or_unnormalized_source_paths_before_db_or_embeddings(
    unsafe_source_path: str,
) -> None:
    db_spy = MagicMock(spec=Session)
    embedder_spy = MagicMock(spec=GeminiEmbeddingService)
    embedder_spy.config = EmbeddingConfig()

    with pytest.raises(IngestionValidationError):
        ingest_document(
            db_spy,
            source_path=unsafe_source_path,
            content="# Title\n\n## Section\n\nValid body text.",
            embedding_service=embedder_spy,
        )

    db_spy.execute.assert_not_called()
    db_spy.add.assert_not_called()
    db_spy.commit.assert_not_called()
    embedder_spy.embed_chunks.assert_not_called()



def test_discover_approved_knowledge_files_rejects_symlink_escaping_kb_dir_even_inside_backend(
    sqlite_db: Session,
    tmp_path: Path,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    backend_dir = tmp_path / "backend"
    kb_dir = backend_dir / "knowledge_base"
    other_dir = backend_dir / "internal_docs"
    kb_dir.mkdir(parents=True)
    other_dir.mkdir(parents=True)

    for filename in APPROVED_KNOWLEDGE_BASE_FILES:
        (kb_dir / filename).write_text(
            f"# {filename}\n\nApproved body.",
            encoding="utf-8",
        )

    secret_inside_backend = other_dir / "internal_secret.md"
    secret_inside_backend.write_text(
        "# Secret\n\nInternal notes.",
        encoding="utf-8",
    )

    outside_backend = tmp_path / "external_secret.md"
    outside_backend.write_text(
        "# External\n\nExternal notes.",
        encoding="utf-8",
    )

    escaped_candidate = kb_dir / "company_profile.md"
    original_resolve = Path.resolve

    # Scenario 1: The file resolves outside kb_dir but inside backend_dir.
    def resolve_to_internal_backend(
        self: Path,
        strict: bool = False,
    ) -> Path:
        if self == escaped_candidate:
            return original_resolve(secret_inside_backend, strict=strict)
        return original_resolve(self, strict=strict)

    monkeypatch.setattr(Path, "resolve", resolve_to_internal_backend)

    with pytest.raises(
        IngestionValidationError,
        match="knowledge-base directory",
    ):
        discover_approved_knowledge_files(
            kb_dir,
            base_dir=backend_dir,
            require_all_approved=True,
        )

    embedder_spy = MagicMock(spec=GeminiEmbeddingService)

    with pytest.raises(
        IngestionValidationError,
        match="knowledge-base directory",
    ):
        ingest_knowledge_base(
            sqlite_db,
            knowledge_base_dir=kb_dir,
            base_dir=backend_dir,
            embedding_service=embedder_spy,
        )

    embedder_spy.embed_chunks.assert_not_called()

    with pytest.raises(
        IngestionValidationError,
        match="knowledge-base directory",
    ):
        discover_approved_knowledge_files(
            kb_dir,
            base_dir=backend_dir,
            require_all_approved=False,
        )

    # Scenario 2: A broken symlink resolves outside kb_dir.
    broken_target = other_dir / "missing_secret.md"
    original_is_symlink = Path.is_symlink
    original_exists = Path.exists

    monkeypatch.setattr(
        Path,
        "is_symlink",
        lambda self: (
            True if self == escaped_candidate
            else original_is_symlink(self)
        ),
    )
    monkeypatch.setattr(
        Path,
        "exists",
        lambda self: (
            False if self == escaped_candidate
            else original_exists(self)
        ),
    )
    monkeypatch.setattr(
        Path,
        "resolve",
        lambda self, strict=False: (
            original_resolve(broken_target, strict=strict)
            if self == escaped_candidate
            else original_resolve(self, strict=strict)
        ),
    )

    with pytest.raises(
        IngestionValidationError,
        match="knowledge-base directory",
    ):
        discover_approved_knowledge_files(
            kb_dir,
            base_dir=backend_dir,
            require_all_approved=True,
        )

    # Scenario 3: The file resolves outside backend_dir altogether.
    monkeypatch.setattr(
        Path,
        "is_symlink",
        original_is_symlink,
    )
    monkeypatch.setattr(
        Path,
        "exists",
        original_exists,
    )
    monkeypatch.setattr(
        Path,
        "resolve",
        lambda self, strict=False: (
            original_resolve(outside_backend, strict=strict)
            if self == escaped_candidate
            else original_resolve(self, strict=strict)
        ),
    )

    with pytest.raises(
        IngestionValidationError,
        match="knowledge-base directory",
    ):
        discover_approved_knowledge_files(
            kb_dir,
            base_dir=backend_dir,
            require_all_approved=True,
        )


def test_build_chunk_metadata_preserves_original_and_adds_ingestion_fields() -> None:
    original_metadata = {
        "source_path": "knowledge_base/company_profile.md",
        "section_heading": "Operational Metrics",
        "chunk_index": 0,
        "languages": ["en", "am"],
    }
    original_snapshot = dict(original_metadata)

    chunk = DocumentChunkData(
        chunk_index=0,
        content="## Operational Metrics\n\nPRD rig rated depth is up to 750 m.",
        token_count=12,
        source_path="knowledge_base/company_profile.md",
        document_title="TWWD Company Profile",
        section_heading="Operational Metrics",
        heading_path=("TWWD Company Profile", "Operational Metrics"),
        metadata=original_metadata,
    )

    result = _build_chunk_metadata(
        chunk,
        content_hash="a" * 64,
        document_version=3,
        embedding_model="gemini-embedding-001",
    )

    assert result is not chunk.metadata
    assert result == {
        **original_snapshot,
        "content_hash": "a" * 64,
        "document_version": 3,
        "embedding_model": "gemini-embedding-001",
        "embedding_dimensions": REQUIRED_EMBEDDING_DIMENSIONS,
    }

    assert chunk.metadata == original_snapshot
    assert "content_hash" not in chunk.metadata
    assert "document_version" not in chunk.metadata
    assert "embedding_model" not in chunk.metadata
    assert "embedding_dimensions" not in chunk.metadata

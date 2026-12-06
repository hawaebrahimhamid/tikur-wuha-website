"""Tests for RAG Document and DocumentChunk SQLAlchemy models and constraints."""

import hashlib
import uuid

import pytest
from pgvector.sqlalchemy import Vector
from sqlalchemy import CheckConstraint, UniqueConstraint, text
from sqlalchemy.dialects import postgresql
from sqlalchemy.dialects.postgresql import JSONB
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.db.base import Base
from app.db.models import EMBEDDING_DIMENSIONS, ContactInquiry, Document, DocumentChunk


def _sha256_hex(content: str) -> str:
    return hashlib.sha256(content.encode("utf-8")).hexdigest()


def _sample_embedding(value: float = 0.01) -> list[float]:
    return [value] * EMBEDDING_DIMENSIONS


def test_metadata_registers_all_expected_tables() -> None:
    assert {"contact_inquiries", "documents", "document_chunks"}.issubset(
        Base.metadata.tables.keys()
    )
    assert ContactInquiry.__tablename__ == "contact_inquiries"


def test_documents_table_columns_constraints_and_indexes() -> None:
    table = Document.__table__
    expected_columns = {
        "id",
        "source_path",
        "title",
        "content_hash",
        "version",
        "metadata",
        "created_at",
        "updated_at",
    }
    assert expected_columns == set(table.c.keys())
    assert table.c.id.primary_key is True
    assert isinstance(table.c.metadata.type, JSONB)
    assert table.c.metadata.type.compile(postgresql.dialect()) == "JSONB"

    unique_constraints = {
        c.name: tuple(c.columns.keys())
        for c in table.constraints
        if isinstance(c, UniqueConstraint)
    }
    assert unique_constraints.get("uq_documents_source_path") == ("source_path",)

    check_names = {
        c.name for c in table.constraints if isinstance(c, CheckConstraint)
    }
    assert {"ck_documents_version_positive", "ck_documents_content_hash_length"}.issubset(
        check_names
    )

    index_names = {idx.name for idx in table.indexes}
    assert {"ix_documents_content_hash", "ix_documents_updated_at"}.issubset(
        index_names
    )


def test_document_chunks_table_columns_constraints_and_indexes() -> None:
    table = DocumentChunk.__table__
    expected_columns = {
        "id",
        "document_id",
        "chunk_index",
        "content",
        "metadata",
        "embedding",
        "created_at",
    }
    assert expected_columns == set(table.c.keys())
    assert table.c.id.primary_key is True
    assert isinstance(table.c.metadata.type, JSONB)
    assert table.c.metadata.type.compile(postgresql.dialect()) == "JSONB"
    assert isinstance(table.c.embedding.type, Vector)
    assert table.c.embedding.type.dim == 768
    assert table.c.embedding.type.compile(postgresql.dialect()) == "VECTOR(768)"

    fks = list(table.foreign_keys)
    assert len(fks) == 1
    assert fks[0].target_fullname == "documents.id"
    assert fks[0].ondelete == "CASCADE"

    unique_constraints = {
        c.name: tuple(c.columns.keys())
        for c in table.constraints
        if isinstance(c, UniqueConstraint)
    }
    assert unique_constraints.get("uq_document_chunks_document_id_chunk_index") == (
        "document_id",
        "chunk_index",
    )

    check_names = {
        c.name for c in table.constraints if isinstance(c, CheckConstraint)
    }
    assert "ck_document_chunks_chunk_index_non_negative" in check_names

    index_names = {idx.name for idx in table.indexes}
    assert {"ix_document_chunks_document_id", "ix_document_chunks_created_at"}.issubset(
        index_names
    )
    # No HNSW index should exist in Milestone 1
    assert not any(
        (idx.dialect_options.get("postgresql", {}).get("using") == "hnsw")
        for idx in table.indexes
    )


def test_document_and_chunks_persistence_and_cascade_delete(sqlite_db: Session) -> None:
    sqlite_db.execute(text("PRAGMA foreign_keys=ON"))

    doc = Document(
        source_path="knowledge_base/company_profile.md",
        title="TWWD Company Profile",
        content_hash=_sha256_hex("TWWD profile v1"),
        doc_metadata={"category": "company", "approved": True},
    )
    chunk_1 = DocumentChunk(
        chunk_index=1,
        content="Second chunk text.",
        chunk_metadata={"section": "Services"},
        embedding=_sample_embedding(0.02),
    )
    chunk_0 = DocumentChunk(
        chunk_index=0,
        content="First chunk text.",
        chunk_metadata={"section": "Overview"},
        embedding=_sample_embedding(0.01),
    )
    doc.chunks.extend([chunk_1, chunk_0])

    sqlite_db.add(doc)
    sqlite_db.commit()
    sqlite_db.refresh(doc)

    assert isinstance(doc.id, uuid.UUID)
    assert doc.version == 1
    assert doc.doc_metadata == {"category": "company", "approved": True}
    assert [c.chunk_index for c in doc.chunks] == [0, 1]
    assert len(doc.chunks[0].embedding) == 768

    sqlite_db.delete(doc)
    sqlite_db.commit()

    assert sqlite_db.query(Document).count() == 0
    assert sqlite_db.query(DocumentChunk).count() == 0


def test_document_unique_source_path_and_chunk_uniqueness(sqlite_db: Session) -> None:
    doc1 = Document(
        source_path="knowledge_base/services.md",
        title="Services",
        content_hash=_sha256_hex("services"),
    )
    doc1.chunks.append(
        DocumentChunk(
            chunk_index=0,
            content="Chunk 0",
            embedding=_sample_embedding(),
        )
    )
    sqlite_db.add(doc1)
    sqlite_db.commit()

    # Duplicate source_path must fail
    dup_doc = Document(
        source_path="knowledge_base/services.md",
        title="Duplicate Services",
        content_hash=_sha256_hex("services v2"),
    )
    sqlite_db.add(dup_doc)
    with pytest.raises(IntegrityError):
        sqlite_db.commit()
    sqlite_db.rollback()

    # Duplicate (document_id, chunk_index) must fail
    dup_chunk = DocumentChunk(
        document_id=doc1.id,
        chunk_index=0,
        content="Duplicate chunk 0",
        embedding=_sample_embedding(),
    )
    sqlite_db.add(dup_chunk)
    with pytest.raises(IntegrityError):
        sqlite_db.commit()
    sqlite_db.rollback()


def test_document_and_chunk_check_constraints(sqlite_db: Session) -> None:
    bad_hash_doc = Document(
        source_path="knowledge_base/bad_hash.md",
        title="Bad Hash",
        content_hash="too-short",
    )
    sqlite_db.add(bad_hash_doc)
    with pytest.raises(IntegrityError):
        sqlite_db.commit()
    sqlite_db.rollback()

    bad_version_doc = Document(
        source_path="knowledge_base/bad_version.md",
        title="Bad Version",
        content_hash=_sha256_hex("ok"),
        version=0,
    )
    sqlite_db.add(bad_version_doc)
    with pytest.raises(IntegrityError):
        sqlite_db.commit()
    sqlite_db.rollback()

    valid_doc = Document(
        source_path="knowledge_base/valid.md",
        title="Valid",
        content_hash=_sha256_hex("valid"),
    )
    sqlite_db.add(valid_doc)
    sqlite_db.commit()

    bad_chunk = DocumentChunk(
        document_id=valid_doc.id,
        chunk_index=-1,
        content="Negative index",
        embedding=_sample_embedding(),
    )
    sqlite_db.add(bad_chunk)
    with pytest.raises(IntegrityError):
        sqlite_db.commit()
    sqlite_db.rollback()

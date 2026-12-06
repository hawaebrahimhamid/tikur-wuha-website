"""SQLAlchemy ORM models for Phase 2 (Contact Inquiries) and Phase 3 (RAG Knowledge Base)."""

import secrets
import uuid
from datetime import datetime, timezone
from typing import Any

from pgvector.sqlalchemy import Vector
from sqlalchemy import (
    JSON,
    CheckConstraint,
    DateTime,
    ForeignKey,
    Index,
    Integer,
    String,
    Text,
    UniqueConstraint,
    Uuid,
    func,
    text,
)
from sqlalchemy.dialects.postgresql import JSONB
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base

VALID_INQUIRY_STATUSES = ("new", "reviewed", "resolved", "archived")
EMBEDDING_DIMENSIONS = 768

# Use PostgreSQL JSONB in production/Neon while falling back to JSON for SQLite unit tests.
JSONBType = JSONB().with_variant(JSON(), "sqlite")


def generate_reference_code() -> str:
    """Generate a human-friendly unique inquiry reference code (e.g. TWWD-2026-A1B2C3D4)."""
    year = datetime.now(timezone.utc).year
    token = secrets.token_hex(4).upper()
    return f"TWWD-{year}-{token}"


class ContactInquiry(Base):
    """Stores project consultation and quote inquiries submitted to TWWD."""

    __tablename__ = "contact_inquiries"

    id: Mapped[uuid.UUID] = mapped_column(
        Uuid(as_uuid=True),
        primary_key=True,
        default=uuid.uuid4,
    )
    reference_code: Mapped[str] = mapped_column(
        String(32),
        unique=True,
        nullable=False,
        default=generate_reference_code,
    )
    name: Mapped[str] = mapped_column(String(150), nullable=False)
    email: Mapped[str] = mapped_column(String(254), nullable=False)
    phone: Mapped[str | None] = mapped_column(String(40), nullable=True)
    organization: Mapped[str | None] = mapped_column(String(150), nullable=True)
    subject: Mapped[str | None] = mapped_column(String(200), nullable=True)
    message: Mapped[str] = mapped_column(Text, nullable=False)
    status: Mapped[str] = mapped_column(
        String(32),
        nullable=False,
        default="new",
        server_default="new",
    )
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        nullable=False,
        server_default=func.now(),
    )

    __table_args__ = (
        CheckConstraint(
            "status IN ('new', 'reviewed', 'resolved', 'archived')",
            name="ck_contact_inquiries_status",
        ),
        Index("ix_contact_inquiries_reference_code", "reference_code", unique=True),
        Index("ix_contact_inquiries_created_at", "created_at"),
        Index("ix_contact_inquiries_status", "status"),
    )


class Document(Base):
    """Stores source-tracked knowledge-base documents for TWWD RAG ingestion."""

    __tablename__ = "documents"

    id: Mapped[uuid.UUID] = mapped_column(
        Uuid(as_uuid=True),
        primary_key=True,
        default=uuid.uuid4,
    )
    source_path: Mapped[str] = mapped_column(String(500), nullable=False)
    title: Mapped[str] = mapped_column(String(255), nullable=False)
    content_hash: Mapped[str] = mapped_column(String(64), nullable=False)
    version: Mapped[int] = mapped_column(
        Integer,
        nullable=False,
        default=1,
        server_default="1",
    )
    doc_metadata: Mapped[dict[str, Any]] = mapped_column(
        "metadata",
        JSONBType,
        nullable=False,
        default=dict,
        server_default=text("'{}'"),
    )
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        nullable=False,
        server_default=func.now(),
    )
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        nullable=False,
        server_default=func.now(),
        onupdate=func.now(),
    )

    chunks: Mapped[list["DocumentChunk"]] = relationship(
        back_populates="document",
        cascade="all, delete-orphan",
        passive_deletes=True,
        order_by="DocumentChunk.chunk_index",
    )

    __table_args__ = (
        UniqueConstraint("source_path", name="uq_documents_source_path"),
        CheckConstraint("version >= 1", name="ck_documents_version_positive"),
        CheckConstraint(
            "length(content_hash) = 64",
            name="ck_documents_content_hash_length",
        ),
        Index("ix_documents_content_hash", "content_hash"),
        Index("ix_documents_updated_at", "updated_at"),
    )


class DocumentChunk(Base):
    """Stores chunked document passages and 768-dim Gemini embeddings for RAG retrieval."""

    __tablename__ = "document_chunks"

    id: Mapped[uuid.UUID] = mapped_column(
        Uuid(as_uuid=True),
        primary_key=True,
        default=uuid.uuid4,
    )
    document_id: Mapped[uuid.UUID] = mapped_column(
        Uuid(as_uuid=True),
        ForeignKey("documents.id", ondelete="CASCADE", name="fk_document_chunks_document_id"),
        nullable=False,
    )
    chunk_index: Mapped[int] = mapped_column(Integer, nullable=False)
    content: Mapped[str] = mapped_column(Text, nullable=False)
    chunk_metadata: Mapped[dict[str, Any]] = mapped_column(
        "metadata",
        JSONBType,
        nullable=False,
        default=dict,
        server_default=text("'{}'"),
    )
    embedding: Mapped[list[float]] = mapped_column(
        Vector(EMBEDDING_DIMENSIONS),
        nullable=False,
    )
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        nullable=False,
        server_default=func.now(),
    )

    document: Mapped["Document"] = relationship(back_populates="chunks")

    __table_args__ = (
        UniqueConstraint(
            "document_id",
            "chunk_index",
            name="uq_document_chunks_document_id_chunk_index",
        ),
        CheckConstraint(
            "chunk_index >= 0",
            name="ck_document_chunks_chunk_index_non_negative",
        ),
        Index("ix_document_chunks_document_id", "document_id"),
        Index("ix_document_chunks_created_at", "created_at"),
    )

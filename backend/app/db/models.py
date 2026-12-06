"""SQLAlchemy ORM models for Phase 2 (Contact Inquiries)."""

import secrets
import uuid
from datetime import datetime, timezone

from sqlalchemy import CheckConstraint, DateTime, Index, String, Text, Uuid, func
from sqlalchemy.orm import Mapped, mapped_column

from app.db.base import Base

VALID_INQUIRY_STATUSES = ("new", "reviewed", "resolved", "archived")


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

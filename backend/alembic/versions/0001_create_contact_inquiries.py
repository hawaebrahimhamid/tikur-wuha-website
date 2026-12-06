"""Create contact_inquiries table (preserving existing pgvector extension).

Revision ID: 0001_contact_inquiries
Revises:
Create Date: 2026-12-05
"""

from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa

revision: str = "0001_contact_inquiries"
down_revision: Union[str, Sequence[str], None] = None
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    # Note: pgvector (`vector` extension) is already installed on Neon and is
    # intentionally preserved untouched here. Document/embedding tables belong
    # to the upcoming RAG phase.
    op.create_table(
        "contact_inquiries",
        sa.Column("id", sa.Uuid(), nullable=False),
        sa.Column("reference_code", sa.String(length=32), nullable=False),
        sa.Column("name", sa.String(length=150), nullable=False),
        sa.Column("email", sa.String(length=254), nullable=False),
        sa.Column("phone", sa.String(length=40), nullable=True),
        sa.Column("organization", sa.String(length=150), nullable=True),
        sa.Column("subject", sa.String(length=200), nullable=True),
        sa.Column("message", sa.Text(), nullable=False),
        sa.Column(
            "status",
            sa.String(length=32),
            server_default="new",
            nullable=False,
        ),
        sa.Column(
            "created_at",
            sa.DateTime(timezone=True),
            server_default=sa.text("now()"),
            nullable=False,
        ),
        sa.CheckConstraint(
            "status IN ('new', 'reviewed', 'resolved', 'archived')",
            name="ck_contact_inquiries_status",
        ),
        sa.PrimaryKeyConstraint("id"),
    )
    op.create_index(
        "ix_contact_inquiries_reference_code",
        "contact_inquiries",
        ["reference_code"],
        unique=True,
    )
    op.create_index(
        "ix_contact_inquiries_created_at",
        "contact_inquiries",
        ["created_at"],
        unique=False,
    )
    op.create_index(
        "ix_contact_inquiries_status",
        "contact_inquiries",
        ["status"],
        unique=False,
    )


def downgrade() -> None:
    op.drop_index("ix_contact_inquiries_status", table_name="contact_inquiries")
    op.drop_index("ix_contact_inquiries_created_at", table_name="contact_inquiries")
    op.drop_index(
        "ix_contact_inquiries_reference_code", table_name="contact_inquiries"
    )
    op.drop_table("contact_inquiries")

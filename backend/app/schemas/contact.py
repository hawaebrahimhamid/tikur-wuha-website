"""Pydantic validation schemas for contact inquiries."""

import uuid
from datetime import datetime
from typing import Annotated

from pydantic import BaseModel, ConfigDict, EmailStr, Field, field_validator


def _strip_optional(value: str | None) -> str | None:
    if value is None:
        return None
    cleaned = value.strip()
    return cleaned if cleaned else None


class ContactInquiryCreate(BaseModel):
    """Validated payload accepted by POST /api/v1/contact."""

    model_config = ConfigDict(str_strip_whitespace=True)

    name: Annotated[str, Field(min_length=2, max_length=150)]
    email: EmailStr
    phone: Annotated[str | None, Field(default=None, max_length=40)] = None
    organization: Annotated[str | None, Field(default=None, max_length=150)] = None
    subject: Annotated[str | None, Field(default=None, max_length=200)] = None
    message: Annotated[str, Field(min_length=10, max_length=5000)]

    # Optional hidden honeypot field for basic automated-bot spam filtering.
    website: Annotated[str | None, Field(default=None, max_length=200)] = None

    @field_validator("email", mode="after")
    @classmethod
    def normalize_email(cls, value: EmailStr) -> str:
        return str(value).strip().lower()

    @field_validator("phone", "organization", "subject", mode="before")
    @classmethod
    def clean_optional_fields(cls, value: str | None) -> str | None:
        return _strip_optional(value)

    @field_validator("website", mode="after")
    @classmethod
    def reject_honeypot_spam(cls, value: str | None) -> str | None:
        if value and value.strip():
            raise ValueError("Automated spam submission rejected.")
        return None


class ContactInquiryResponse(BaseModel):
    """Confirmation response returned after persisting a contact inquiry."""

    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    reference_code: str
    status: str
    created_at: datetime
    message: str

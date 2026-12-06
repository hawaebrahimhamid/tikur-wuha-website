"""Persistence service for TWWD contact inquiries."""

from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.db.models import ContactInquiry, generate_reference_code
from app.schemas.contact import ContactInquiryCreate


def create_contact_inquiry(
    db: Session, payload: ContactInquiryCreate
) -> ContactInquiry:
    """
    Create and persist a new ContactInquiry row with a unique reference_code.

    Retries reference code generation if an extremely unlikely collision occurs.
    """
    for attempt in range(3):
        inquiry = ContactInquiry(
            reference_code=generate_reference_code(),
            name=payload.name,
            email=str(payload.email),
            phone=payload.phone,
            organization=payload.organization,
            subject=payload.subject,
            message=payload.message,
            status="new",
        )
        db.add(inquiry)
        try:
            db.commit()
            db.refresh(inquiry)
            return inquiry
        except IntegrityError:
            db.rollback()
            if attempt == 2:
                raise
    raise RuntimeError("Failed to persist contact inquiry.")

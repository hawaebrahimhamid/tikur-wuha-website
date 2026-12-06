"""Public contact inquiry submission endpoint."""

import logging
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.schemas.contact import ContactInquiryCreate, ContactInquiryResponse
from app.services.contact import create_contact_inquiry

router = APIRouter(prefix="/api/v1", tags=["Contact"])
logger = logging.getLogger("twwd.contact")


@router.post(
    "/contact",
    response_model=ContactInquiryResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Submit and persist a project consultation inquiry",
)
def submit_contact_inquiry(
    payload: ContactInquiryCreate,
    db: Session = Depends(get_db),
) -> ContactInquiryResponse:
    """Validate a visitor's inquiry, save it to PostgreSQL, and return a reference ID."""
    try:
        inquiry = create_contact_inquiry(db, payload)
    except SQLAlchemyError as exc:
        logger.error("Database error persisting contact inquiry: %s", type(exc).__name__)
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Unable to record inquiry right now. Please try again shortly.",
        ) from exc

    logger.info("Recorded contact inquiry %s", inquiry.reference_code)
    return ContactInquiryResponse(
        id=inquiry.id,
        reference_code=inquiry.reference_code,
        status=inquiry.status,
        created_at=inquiry.created_at,
        message=(
            "Your inquiry has been saved. Please keep your reference code "
            "for follow-up with the TWWD engineering team."
        ),
    )

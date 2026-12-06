"""Tests for POST /api/v1/contact validation, spam defense, and DB persistence."""

from fastapi.testclient import TestClient
from sqlalchemy.orm import Session

from app.db.models import ContactInquiry


def test_create_contact_inquiry_persists_row_and_returns_reference(
    client_with_db: TestClient,
    sqlite_db: Session,
) -> None:
    payload = {
        "name": "  Abebe Kebede  ",
        "email": "ABEBE.Kebede@Example.COM",
        "phone": " +251 91 234 5678 ",
        "organization": "Oromia Water Works",
        "subject": "350m Borehole Drilling Consultation",
        "message": "We need hydrogeological survey and deep borehole drilling in Burayu.",
    }
    response = client_with_db.post("/api/v1/contact", json=payload)
    assert response.status_code == 201

    body = response.json()
    assert body["reference_code"].startswith("TWWD-")
    assert body["status"] == "new"
    assert "id" in body
    assert "created_at" in body

    saved = sqlite_db.query(ContactInquiry).one()
    assert saved.name == "Abebe Kebede"
    assert saved.email == "abebe.kebede@example.com"
    assert saved.phone == "+251 91 234 5678"
    assert saved.organization == "Oromia Water Works"
    assert saved.reference_code == body["reference_code"]


def test_create_contact_inquiry_with_minimal_fields(
    client_with_db: TestClient,
    sqlite_db: Session,
) -> None:
    payload = {
        "name": "Sara Tadesse",
        "email": "sara@example.org",
        "phone": "   ",
        "message": "Requesting technical consultation for borehole rehabilitation.",
    }
    response = client_with_db.post("/api/v1/contact", json=payload)
    assert response.status_code == 201

    saved = sqlite_db.query(ContactInquiry).one()
    assert saved.phone is None
    assert saved.organization is None
    assert saved.subject is None


def test_contact_rejects_invalid_email(
    client_with_db: TestClient,
    sqlite_db: Session,
) -> None:
    response = client_with_db.post(
        "/api/v1/contact",
        json={
            "name": "Abebe",
            "email": "not-an-email",
            "message": "Valid length inquiry message for testing.",
        },
    )
    assert response.status_code == 422
    assert sqlite_db.query(ContactInquiry).count() == 0


def test_contact_rejects_short_message(
    client_with_db: TestClient,
    sqlite_db: Session,
) -> None:
    response = client_with_db.post(
        "/api/v1/contact",
        json={
            "name": "Abebe",
            "email": "abebe@example.com",
            "message": "Too short",
        },
    )
    assert response.status_code == 422
    assert sqlite_db.query(ContactInquiry).count() == 0


def test_contact_rejects_honeypot_spam(
    client_with_db: TestClient,
    sqlite_db: Session,
) -> None:
    response = client_with_db.post(
        "/api/v1/contact",
        json={
            "name": "Spam Bot",
            "email": "bot@example.com",
            "message": "Buy cheap backlinks right now on our site!",
            "website": "https://spam.example.com",
        },
    )
    assert response.status_code == 422
    assert sqlite_db.query(ContactInquiry).count() == 0


def test_contact_returns_503_when_database_unconfigured(
    client_without_db: TestClient,
) -> None:
    response = client_without_db.post(
        "/api/v1/contact",
        json={
            "name": "Abebe Kebede",
            "email": "abebe@example.com",
            "message": "Requesting a consultation when DB is not configured yet.",
        },
    )
    assert response.status_code == 503


def test_public_get_contact_inquiries_is_not_exposed(
    client_with_db: TestClient,
) -> None:
    response = client_with_db.get("/api/v1/contact")
    assert response.status_code == 405

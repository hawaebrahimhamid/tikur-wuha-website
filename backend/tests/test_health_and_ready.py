"""Tests for /health, /ready, and PostgreSQL SSL URL normalization."""

import pytest
from fastapi.testclient import TestClient

from app.api.routes import health as health_routes
from app.db.session import normalize_postgres_url


def test_health_returns_ok(client_without_db: TestClient) -> None:
    response = client_without_db.get("/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "ok"
    assert data["version"] == "0.2.0"


def test_ready_returns_503_when_database_not_configured(
    client_without_db: TestClient,
) -> None:
    response = client_without_db.get("/ready")
    assert response.status_code == 503
    data = response.json()
    assert data["status"] == "not_ready"
    assert data["checks"]["database"]["configured"] is False
    assert data["checks"]["database"]["status"] == "not_configured"


def test_ready_returns_200_when_database_check_succeeds(
    client_without_db: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    monkeypatch.setattr(
        health_routes,
        "check_database_health",
        lambda: {
            "ready": True,
            "database": {
                "configured": True,
                "status": "connected",
                "pgvector_installed": True,
                "pgvector_version": "0.8.7",
            },
            "message": "PostgreSQL connection verified.",
        },
    )
    response = client_without_db.get("/ready")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "ready"
    assert data["checks"]["database"]["status"] == "connected"
    assert data["checks"]["database"]["pgvector_version"] == "0.8.7"


def test_ready_returns_503_when_database_unreachable(
    client_without_db: TestClient,
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    monkeypatch.setattr(
        health_routes,
        "check_database_health",
        lambda: {
            "ready": False,
            "database": {"configured": True, "status": "unreachable"},
            "message": "Database connection check failed.",
        },
    )
    response = client_without_db.get("/ready")
    assert response.status_code == 503
    assert response.json()["checks"]["database"]["status"] == "unreachable"


def test_normalize_postgres_url_enforces_psycopg_and_ssl() -> None:
    converted = normalize_postgres_url("postgres://user:pass@ep-demo.neon.tech/neondb")
    assert converted.startswith("postgresql+psycopg://")
    assert "sslmode=require" in converted

    upgraded = normalize_postgres_url(
        "postgresql://user:pass@ep-demo.neon.tech/neondb?sslmode=disable"
    )
    assert "sslmode=require" in upgraded
    assert "sslmode=disable" not in upgraded

    strict = normalize_postgres_url(
        "postgresql://user:pass@ep-demo.neon.tech/neondb?sslmode=verify-full"
    )
    assert "sslmode=verify-full" in strict

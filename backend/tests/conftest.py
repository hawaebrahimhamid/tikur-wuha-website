"""Pytest fixtures providing isolated test database sessions without touching Neon."""

from collections.abc import Generator
from pathlib import Path
import sys

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import Session, sessionmaker
from sqlalchemy.pool import StaticPool

BACKEND_DIR = Path(__file__).resolve().parents[1]
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

from app.db.base import Base  # noqa: E402
from app.db.session import get_db, reset_engine_cache  # noqa: E402
from app.main import app  # noqa: E402


@pytest.fixture()
def sqlite_db() -> Generator[Session, None, None]:
    """Create a fresh in-memory SQLite database for each test."""
    engine = create_engine(
        "sqlite+pysqlite:///:memory:",
        connect_args={"check_same_thread": False},
        poolclass=StaticPool,
        future=True,
    )
    Base.metadata.create_all(bind=engine)
    TestingSessionLocal = sessionmaker(
        bind=engine,
        autocommit=False,
        autoflush=False,
        expire_on_commit=False,
    )
    session = TestingSessionLocal()
    try:
        yield session
    finally:
        session.close()
        Base.metadata.drop_all(bind=engine)
        engine.dispose()


@pytest.fixture()
def client_with_db(sqlite_db: Session) -> Generator[TestClient, None, None]:
    """FastAPI TestClient wired to the isolated in-memory SQLite session."""

    def override_get_db() -> Generator[Session, None, None]:
        yield sqlite_db

    app.dependency_overrides[get_db] = override_get_db
    with TestClient(app) as client:
        yield client
    app.dependency_overrides.clear()


@pytest.fixture()
def client_without_db(monkeypatch: pytest.MonkeyPatch) -> Generator[TestClient, None, None]:
    """FastAPI TestClient with DATABASE_URL unset to verify unconfigured behavior."""
    from app.core.config import get_settings

    monkeypatch.delenv("DATABASE_URL", raising=False)
    monkeypatch.delenv("DATABASE_MIGRATION_URL", raising=False)
    get_settings.cache_clear()
    reset_engine_cache()

    # Override Settings.model_config env_file lookup for isolated test
    monkeypatch.setattr(get_settings(), "DATABASE_URL", None)
    monkeypatch.setattr(get_settings(), "DATABASE_MIGRATION_URL", None)

    with TestClient(app) as client:
        yield client

    get_settings.cache_clear()
    reset_engine_cache()

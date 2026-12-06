"""Synchronous SQLAlchemy engine, SSL normalization, and FastAPI session dependency."""

import logging
from collections.abc import Generator
from threading import Lock
from urllib.parse import parse_qsl, urlencode, urlsplit, urlunsplit

from sqlalchemy import Engine, create_engine, text
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session, sessionmaker

from app.core.config import get_settings

logger = logging.getLogger("twwd.db")

_engine_lock = Lock()
_engine: Engine | None = None
_session_factory: sessionmaker[Session] | None = None
_cached_url: str | None = None


class DatabaseNotConfiguredError(RuntimeError):
    """Raised when a database-backed operation runs without DATABASE_URL set."""


def normalize_postgres_url(raw_url: str) -> str:
    """
    Convert a standard Neon postgresql:// URL to SQLAlchemy's psycopg v3 dialect
    and guarantee SSL (sslmode=require or stricter) is enabled.
    """
    cleaned = raw_url.strip()
    if cleaned.startswith("sqlite"):
        return cleaned

    parts = urlsplit(cleaned)
    scheme = parts.scheme.lower()
    if scheme in ("postgres", "postgresql"):
        scheme = "postgresql+psycopg"
    elif scheme != "postgresql+psycopg":
        raise ValueError(f"Unsupported database scheme: {parts.scheme}")

    query_params = dict(parse_qsl(parts.query, keep_blank_values=True))
    # Enforce SSL unless the user already configured an even stricter SSL mode.
    ssl_mode = query_params.get("sslmode", "").lower()
    if ssl_mode not in ("require", "verify-ca", "verify-full"):
        query_params["sslmode"] = "require"

    return urlunsplit(
        (scheme, parts.netloc, parts.path, urlencode(query_params), parts.fragment)
    )


def create_postgres_engine(raw_url: str) -> Engine:
    """Create a SQLAlchemy Engine with Neon-friendly pooling and required SSL."""
    settings = get_settings()
    normalized_url = normalize_postgres_url(raw_url)

    if normalized_url.startswith("sqlite"):
        return create_engine(normalized_url, future=True)

    return create_engine(
        normalized_url,
        pool_pre_ping=True,
        pool_size=settings.DB_POOL_SIZE,
        max_overflow=settings.DB_MAX_OVERFLOW,
        pool_recycle=settings.DB_POOL_RECYCLE,
        connect_args={
            "sslmode": "require",
            "connect_timeout": settings.DB_CONNECT_TIMEOUT_SECONDS,
        },
        future=True,
    )


def get_session_factory() -> sessionmaker[Session] | None:
    """Return cached sessionmaker if DATABASE_URL is configured, else None."""
    global _engine, _session_factory, _cached_url

    settings = get_settings()
    if not settings.DATABASE_URL or not settings.DATABASE_URL.strip():
        return None

    with _engine_lock:
        if _session_factory is None or _cached_url != settings.DATABASE_URL:
            if _engine is not None:
                _engine.dispose()
            _engine = create_postgres_engine(settings.DATABASE_URL)
            _session_factory = sessionmaker(
                bind=_engine,
                autocommit=False,
                autoflush=False,
                expire_on_commit=False,
            )
            _cached_url = settings.DATABASE_URL

    return _session_factory


def reset_engine_cache() -> None:
    """Dispose cached engine/sessionmaker (useful in tests when settings change)."""
    global _engine, _session_factory, _cached_url
    with _engine_lock:
        if _engine is not None:
            _engine.dispose()
        _engine = None
        _session_factory = None
        _cached_url = None


def get_db() -> Generator[Session, None, None]:
    """FastAPI dependency that yields one SQLAlchemy session per request."""
    factory = get_session_factory()
    if factory is None:
        raise DatabaseNotConfiguredError(
            "DATABASE_URL is not configured yet."
        )

    db = factory()
    try:
        yield db
    finally:
        db.close()


def check_database_health() -> dict[str, object]:
    """
    Verify live database connectivity and report existing pgvector extension version.
    Never logs or returns connection strings.
    """
    settings = get_settings()
    if not settings.DATABASE_URL or not settings.DATABASE_URL.strip():
        return {
            "ready": False,
            "database": {
                "configured": False,
                "status": "not_configured",
            },
            "message": "DATABASE_URL is not configured yet.",
        }

    try:
        factory = get_session_factory()
        assert factory is not None
        with factory() as db:
            db.execute(text("SELECT 1"))
            vector_version = None
            if db.bind is not None and db.bind.dialect.name == "postgresql":
                vector_version = db.execute(
                    text(
                        "SELECT extversion FROM pg_extension WHERE extname = 'vector'"
                    )
                ).scalar_one_or_none()
        return {
            "ready": True,
            "database": {
                "configured": True,
                "status": "connected",
                "pgvector_installed": vector_version is not None,
                "pgvector_version": vector_version,
            },
            "message": "PostgreSQL connection verified.",
        }
    except SQLAlchemyError as exc:
        logger.warning("Database readiness check failed: %s", type(exc).__name__)
        return {
            "ready": False,
            "database": {
                "configured": True,
                "status": "unreachable",
            },
            "message": "Database connection check failed.",
        }

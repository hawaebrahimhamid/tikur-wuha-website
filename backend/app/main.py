"""FastAPI application entry point for TWWD Phase 2."""

import logging
from fastapi import FastAPI, Request, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from app.api.routes import contact, health
from app.core.config import get_settings
from app.db.session import DatabaseNotConfiguredError

settings = get_settings()

logging.basicConfig(
    level=getattr(logging, settings.LOG_LEVEL.upper(), logging.INFO),
    format="%(asctime)s | %(levelname)s | %(name)s | %(message)s",
)
logger = logging.getLogger("twwd.api")

app = FastAPI(
    title=settings.APP_NAME,
    description=settings.APP_DESCRIPTION,
    version=settings.APP_VERSION,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type", "X-Admin-Key"],
)


@app.exception_handler(DatabaseNotConfiguredError)
def handle_db_not_configured(
    request: Request, exc: DatabaseNotConfiguredError
) -> JSONResponse:
    """Return a clean 503 if a DB-backed route is called before DATABASE_URL is set."""
    logger.warning("Database request rejected on %s: not configured", request.url.path)
    return JSONResponse(
        status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
        content={
            "detail": "Database service is not configured yet.",
        },
    )


app.include_router(health.router)
app.include_router(contact.router)

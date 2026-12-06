"""Health and readiness endpoints."""

import logging
from fastapi import APIRouter, status
from fastapi.responses import JSONResponse

from app.core.config import get_settings
from app.db.session import check_database_health

router = APIRouter(tags=["Health"])
logger = logging.getLogger("twwd.health")


@router.get(
    "/health",
    summary="Basic service liveness check",
)
def health_check() -> dict[str, str]:
    """Confirm that the FastAPI process is running and able to respond."""
    settings = get_settings()
    return {
        "status": "ok",
        "service": settings.APP_NAME,
        "version": settings.APP_VERSION,
        "environment": settings.ENVIRONMENT,
    }


@router.get(
    "/ready",
    summary="Service readiness check including PostgreSQL connectivity",
)
def readiness_check() -> JSONResponse:
    """
    Verify live Neon PostgreSQL connectivity via SELECT 1 and return HTTP 200
    only when the database is reachable, or HTTP 503 otherwise.
    """
    settings = get_settings()
    db_status = check_database_health()

    if db_status["ready"]:
        return JSONResponse(
            status_code=status.HTTP_200_OK,
            content={
                "status": "ready",
                "service": settings.APP_NAME,
                "version": settings.APP_VERSION,
                "checks": {"database": db_status["database"]},
                "message": db_status["message"],
            },
        )

    logger.info("Readiness check returned not_ready: %s", db_status["message"])
    return JSONResponse(
        status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
        content={
            "status": "not_ready",
            "service": settings.APP_NAME,
            "version": settings.APP_VERSION,
            "checks": {"database": db_status["database"]},
            "message": db_status["message"],
        },
    )

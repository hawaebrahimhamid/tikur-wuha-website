"""Application configuration loaded safely from environment variables."""

from functools import lru_cache
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Typed backend settings for FastAPI and Neon PostgreSQL."""

    APP_NAME: str = "TWWD Engineering API"
    APP_DESCRIPTION: str = (
        "Standalone FastAPI backend for Tikur Wuha Well Drilling and Related Work PLC."
    )
    APP_VERSION: str = "0.2.0"
    ENVIRONMENT: str = "development"
    LOG_LEVEL: str = "INFO"

    # Comma-separated origins allowed by CORS.
    ALLOWED_ORIGINS: str = "http://localhost:3000,http://127.0.0.1:3000"

    # Neon PostgreSQL connection strings (kept optional at import time so /health
    # can still run and /ready can truthfully report unconfigured DB).
    DATABASE_URL: str | None = None
    DATABASE_MIGRATION_URL: str | None = None

    # Conservative connection pool settings suitable for Neon + Render Free (512 MB RAM).
    DB_POOL_SIZE: int = 5
    DB_MAX_OVERFLOW: int = 5
    DB_POOL_RECYCLE: int = 300
    DB_CONNECT_TIMEOUT_SECONDS: int = 10

    # Gemini AI configuration (kept optional at import time so /health and non-AI
    # routes remain operational even if GEMINI_API_KEY is not configured yet).
    GEMINI_API_KEY: str | None = None
    GEMINI_EMBEDDING_MODEL: str = "gemini-embedding-001"
    GEMINI_EMBEDDING_DIMENSIONS: int = 768

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )

    @property
    def cors_origins(self) -> list[str]:
        """Parse comma-separated ALLOWED_ORIGINS into a clean list."""
        return [
            origin.strip()
            for origin in self.ALLOWED_ORIGINS.split(",")
            if origin.strip()
        ]


@lru_cache
def get_settings() -> Settings:
    """Return cached Settings instance so env files are parsed once."""
    return Settings()

"""Synchronous Gemini embedding service for TWWD's bilingual RAG pipeline."""

from __future__ import annotations

from collections.abc import Callable, Sequence
from dataclasses import dataclass
from enum import Enum
import logging
import math
import time
from typing import Any

from google import genai
from google.genai import errors as genai_errors
from google.genai import types as genai_types
import httpx

from app.core.config import get_settings
from app.services.chunking import DocumentChunkData

logger = logging.getLogger("twwd.embeddings")

DEFAULT_EMBEDDING_MODEL = "gemini-embedding-001"
REQUIRED_EMBEDDING_DIMENSIONS = 768
_RETRYABLE_CLIENT_STATUS_CODES = frozenset({408, 429})


class EmbeddingTaskType(str, Enum):
    """Supported Gemini retrieval embedding task types."""

    RETRIEVAL_DOCUMENT = "RETRIEVAL_DOCUMENT"
    RETRIEVAL_QUERY = "RETRIEVAL_QUERY"


class EmbeddingError(RuntimeError):
    """Base error raised for Gemini embedding configuration, validation, or API failures."""


class EmbeddingConfigurationError(EmbeddingError):
    """Raised when Gemini API credentials or embedding model settings are invalid or missing."""


class EmbeddingValidationError(EmbeddingError, ValueError):
    """Raised when input text or returned embedding vectors fail validation."""


class EmbeddingAPIError(EmbeddingError):
    """Raised when the Gemini API fails permanently or exhausts transient retries."""

    def __init__(
        self,
        message: str,
        *,
        status_code: int | None = None,
        retryable: bool = False,
    ) -> None:
        super().__init__(message)
        self.status_code = status_code
        self.retryable = retryable


@dataclass(frozen=True, slots=True)
class EmbeddingConfig:
    """Validated configuration for Gemini embedding requests."""

    model: str = DEFAULT_EMBEDDING_MODEL
    dimensions: int = REQUIRED_EMBEDDING_DIMENSIONS
    timeout_seconds: float = 30.0
    max_retries: int = 2
    retry_backoff_seconds: float = 0.5
    batch_size: int = 32

    def __post_init__(self) -> None:
        if not self.model or not self.model.strip():
            raise EmbeddingConfigurationError("Embedding model name must not be empty.")
        if self.dimensions != REQUIRED_EMBEDDING_DIMENSIONS:
            raise EmbeddingConfigurationError(
                f"Embedding dimensions must be exactly {REQUIRED_EMBEDDING_DIMENSIONS}, "
                f"got {self.dimensions}."
            )
        if self.timeout_seconds <= 0:
            raise EmbeddingConfigurationError("timeout_seconds must be positive.")
        if self.max_retries < 0:
            raise EmbeddingConfigurationError("max_retries must be non-negative.")
        if self.retry_backoff_seconds < 0:
            raise EmbeddingConfigurationError("retry_backoff_seconds must be non-negative.")
        if self.batch_size < 1:
            raise EmbeddingConfigurationError("batch_size must be at least 1.")

    @classmethod
    def from_settings(cls) -> "EmbeddingConfig":
        """Build EmbeddingConfig from application Settings."""
        settings = get_settings()
        return cls(
            model=settings.GEMINI_EMBEDDING_MODEL,
            dimensions=settings.GEMINI_EMBEDDING_DIMENSIONS,
        )


@dataclass(frozen=True, slots=True)
class EmbeddingResult:
    """Validated embedding vector returned for a single text input."""

    values: list[float]
    model: str
    dimensions: int
    task_type: EmbeddingTaskType


@dataclass(frozen=True, slots=True)
class ChunkEmbeddingResult:
    """Links a Milestone 2 DocumentChunkData item to its validated 768-dim vector."""

    chunk: DocumentChunkData
    embedding: list[float]
    model: str
    dimensions: int
    task_type: EmbeddingTaskType


def get_gemini_api_key(explicit_api_key: str | None = None) -> str:
    """
    Resolve the Gemini API key from explicit input or Settings (backend/.env / env vars).

    Never logs or includes the secret value in error messages.
    """
    candidate = explicit_api_key if explicit_api_key is not None else get_settings().GEMINI_API_KEY
    if not candidate or not candidate.strip():
        raise EmbeddingConfigurationError(
            "GEMINI_API_KEY is not configured. Set GEMINI_API_KEY in backend/.env "
            "or environment variables."
        )
    return candidate.strip()


def create_genai_client(
    api_key: str | None = None,
    *,
    timeout_seconds: float = 30.0,
) -> genai.Client:
    """Create a synchronous Google Gen AI client configured with an HTTP timeout."""
    if timeout_seconds <= 0:
        raise EmbeddingConfigurationError("timeout_seconds must be positive.")
    resolved_key = get_gemini_api_key(api_key)
    timeout_ms = max(1, int(round(timeout_seconds * 1000)))
    return genai.Client(
        api_key=resolved_key,
        http_options=genai_types.HttpOptions(timeout=timeout_ms),
    )


def _validate_non_empty_text(text: str, *, label: str = "Input text") -> str:
    if not isinstance(text, str) or not text.strip():
        raise EmbeddingValidationError(f"{label} must be a non-empty string.")
    return text.strip()


def _validate_non_empty_texts(texts: Sequence[str]) -> list[str]:
    if not texts:
        raise EmbeddingValidationError("At least one non-empty text is required for embedding.")
    cleaned: list[str] = []
    for idx, item in enumerate(texts):
        cleaned.append(_validate_non_empty_text(item, label=f"Input text at index {idx}"))
    return cleaned


def _validate_embedding_vectors(
    response: Any,
    *,
    expected_count: int,
    expected_dimensions: int,
) -> list[list[float]]:
    embeddings = getattr(response, "embeddings", None)
    if embeddings is None:
        raise EmbeddingValidationError("Gemini response did not include an embeddings list.")
    if len(embeddings) != expected_count:
        raise EmbeddingValidationError(
            f"Expected {expected_count} embedding vector(s), received {len(embeddings)}."
        )

    validated: list[list[float]] = []
    for idx, item in enumerate(embeddings):
        raw_values = getattr(item, "values", None)
        if raw_values is None:
            raise EmbeddingValidationError(
                f"Embedding entry at index {idx} is missing vector values."
            )
        if len(raw_values) != expected_dimensions:
            raise EmbeddingValidationError(
                f"Expected {expected_dimensions} embedding dimensions at index {idx}, "
                f"got {len(raw_values)}."
            )
        vector: list[float] = []
        for dim_idx, raw_num in enumerate(raw_values):
            try:
                num = float(raw_num)
            except (TypeError, ValueError) as exc:
                raise EmbeddingValidationError(
                    f"Non-numeric value at embedding[{idx}][{dim_idx}]."
                ) from exc
            if not math.isfinite(num):
                raise EmbeddingValidationError(
                    f"Non-finite value at embedding[{idx}][{dim_idx}]."
                )
            vector.append(num)
        validated.append(vector)

    return validated


def _classify_api_exception(exc: Exception) -> tuple[bool, int | None, str]:
    """Determine whether an exception is transient/retryable without exposing secrets."""
    if isinstance(exc, genai_errors.ServerError):
        code = getattr(exc, "code", None)
        status = getattr(exc, "status", None) or "SERVER_ERROR"
        return True, code, f"Gemini server error ({code} {status})."

    if isinstance(exc, genai_errors.ClientError):
        code = getattr(exc, "code", None)
        status = getattr(exc, "status", None) or "CLIENT_ERROR"
        retryable = code in _RETRYABLE_CLIENT_STATUS_CODES
        return retryable, code, f"Gemini client error ({code} {status})."

    if isinstance(exc, genai_errors.APIError):
        code = getattr(exc, "code", None)
        status = getattr(exc, "status", None) or "API_ERROR"
        retryable = isinstance(code, int) and (code >= 500 or code in _RETRYABLE_CLIENT_STATUS_CODES)
        return retryable, code, f"Gemini API error ({code} {status})."

    if isinstance(exc, (httpx.TimeoutException, TimeoutError)):
        return True, None, f"Gemini request timed out ({type(exc).__name__})."

    if isinstance(exc, (httpx.TransportError, ConnectionError)):
        return True, None, f"Gemini network transport error ({type(exc).__name__})."

    return False, None, f"Unexpected embedding failure ({type(exc).__name__})."


class GeminiEmbeddingService:
    """
    Reusable synchronous service for generating 768-dimensional Gemini embeddings
    for both knowledge-base documents and user search queries.
    """

    def __init__(
        self,
        *,
        client: Any | None = None,
        api_key: str | None = None,
        config: EmbeddingConfig | None = None,
        sleep_fn: Callable[[float], None] = time.sleep,
    ) -> None:
        self._client = client
        self._api_key = api_key
        self.config = config or EmbeddingConfig.from_settings()
        self._sleep = sleep_fn

    def _get_client(self) -> Any:
        if self._client is None:
            self._client = create_genai_client(
                self._api_key,
                timeout_seconds=self.config.timeout_seconds,
            )
        return self._client

    def _embed_batch_with_retry(
        self,
        contents: Sequence[str],
        *,
        task_type: EmbeddingTaskType,
        title: str | None = None,
    ) -> list[list[float]]:
        client = self._get_client()
        embed_config = genai_types.EmbedContentConfig(
            task_type=task_type.value,
            output_dimensionality=self.config.dimensions,
            title=title if task_type == EmbeddingTaskType.RETRIEVAL_DOCUMENT else None,
        )

        total_attempts = self.config.max_retries + 1
        for attempt in range(total_attempts):
            try:
                logger.debug(
                    "Requesting Gemini embeddings: model=%s task_type=%s count=%d dims=%d attempt=%d/%d",
                    self.config.model,
                    task_type.value,
                    len(contents),
                    self.config.dimensions,
                    attempt + 1,
                    total_attempts,
                )
                payload: str | list[str] = contents[0] if len(contents) == 1 else list(contents)
                response = client.models.embed_content(
                    model=self.config.model,
                    contents=payload,
                    config=embed_config,
                )
                return _validate_embedding_vectors(
                    response,
                    expected_count=len(contents),
                    expected_dimensions=self.config.dimensions,
                )
            except EmbeddingValidationError:
                raise
            except Exception as exc:
                retryable, status_code, safe_summary = _classify_api_exception(exc)
                is_last_attempt = attempt >= total_attempts - 1
                if not retryable or is_last_attempt:
                    logger.error(
                        "Gemini embedding request failed permanently: %s task_type=%s attempts=%d",
                        safe_summary,
                        task_type.value,
                        attempt + 1,
                    )
                    raise EmbeddingAPIError(
                        safe_summary,
                        status_code=status_code,
                        retryable=retryable,
                    ) from exc

                delay = self.config.retry_backoff_seconds * (2**attempt)
                logger.warning(
                    "Transient Gemini embedding failure (%s); retrying in %.2fs (attempt %d/%d)",
                    safe_summary,
                    delay,
                    attempt + 1,
                    total_attempts,
                )
                if delay > 0:
                    self._sleep(delay)

        raise EmbeddingAPIError("Gemini embedding failed after exhausting retries.")

    def embed_text(
        self,
        text: str,
        *,
        task_type: EmbeddingTaskType = EmbeddingTaskType.RETRIEVAL_DOCUMENT,
        title: str | None = None,
    ) -> EmbeddingResult:
        """Embed a single non-empty English or Amharic text string."""
        cleaned = _validate_non_empty_text(text)
        vectors = self._embed_batch_with_retry(
            [cleaned],
            task_type=task_type,
            title=title,
        )
        return EmbeddingResult(
            values=vectors[0],
            model=self.config.model,
            dimensions=self.config.dimensions,
            task_type=task_type,
        )

    def embed_document(self, text: str, *, title: str | None = None) -> EmbeddingResult:
        """Embed a single knowledge-base passage using RETRIEVAL_DOCUMENT."""
        return self.embed_text(
            text,
            task_type=EmbeddingTaskType.RETRIEVAL_DOCUMENT,
            title=title,
        )

    def embed_query(self, query: str) -> EmbeddingResult:
        """Embed a single user search question using RETRIEVAL_QUERY."""
        cleaned_query = _validate_non_empty_text(query, label="Query text")
        return self.embed_text(
            cleaned_query,
            task_type=EmbeddingTaskType.RETRIEVAL_QUERY,
            title=None,
        )

    def embed_documents(
        self,
        texts: Sequence[str],
        *,
        title: str | None = None,
    ) -> list[EmbeddingResult]:
        """Embed multiple document passages in batches using RETRIEVAL_DOCUMENT."""
        cleaned_texts = _validate_non_empty_texts(texts)
        results: list[EmbeddingResult] = []

        for start in range(0, len(cleaned_texts), self.config.batch_size):
            batch = cleaned_texts[start : start + self.config.batch_size]
            vectors = self._embed_batch_with_retry(
                batch,
                task_type=EmbeddingTaskType.RETRIEVAL_DOCUMENT,
                title=title,
            )
            for vector in vectors:
                results.append(
                    EmbeddingResult(
                        values=vector,
                        model=self.config.model,
                        dimensions=self.config.dimensions,
                        task_type=EmbeddingTaskType.RETRIEVAL_DOCUMENT,
                    )
                )

        return results

    def embed_chunks(
        self,
        chunks: Sequence[DocumentChunkData],
    ) -> list[ChunkEmbeddingResult]:
        """
        Generate 768-dim RETRIEVAL_DOCUMENT embeddings for Milestone 2 DocumentChunkData items.

        Consecutive chunks sharing the same `document_title` are batched together
        (up to `config.batch_size`) while preserving input ordering.
        """
        if not chunks:
            raise EmbeddingValidationError(
                "At least one DocumentChunkData item is required for embedding."
            )

        for idx, chunk in enumerate(chunks):
            _validate_non_empty_text(
                chunk.content,
                label=f"Chunk content at index {idx}",
            )

        results: list[ChunkEmbeddingResult] = []
        i = 0
        total = len(chunks)

        while i < total:
            batch_title = chunks[i].document_title or None
            batch_chunks: list[DocumentChunkData] = []
            while (
                i < total
                and len(batch_chunks) < self.config.batch_size
                and (chunks[i].document_title or None) == batch_title
            ):
                batch_chunks.append(chunks[i])
                i += 1

            vectors = self._embed_batch_with_retry(
                [c.content.strip() for c in batch_chunks],
                task_type=EmbeddingTaskType.RETRIEVAL_DOCUMENT,
                title=batch_title,
            )
            for chunk, vector in zip(batch_chunks, vectors):
                results.append(
                    ChunkEmbeddingResult(
                        chunk=chunk,
                        embedding=vector,
                        model=self.config.model,
                        dimensions=self.config.dimensions,
                        task_type=EmbeddingTaskType.RETRIEVAL_DOCUMENT,
                    )
                )

        return results


def embed_document(
    text: str,
    *,
    title: str | None = None,
    service: GeminiEmbeddingService | None = None,
) -> EmbeddingResult:
    """Convenience helper to embed one document passage with default Settings."""
    active_service = service or GeminiEmbeddingService()
    return active_service.embed_document(text, title=title)


def embed_query(
    query: str,
    *,
    service: GeminiEmbeddingService | None = None,
) -> EmbeddingResult:
    """Convenience helper to embed one user search query with default Settings."""
    active_service = service or GeminiEmbeddingService()
    return active_service.embed_query(query)


def embed_chunks(
    chunks: Sequence[DocumentChunkData],
    *,
    service: GeminiEmbeddingService | None = None,
) -> list[ChunkEmbeddingResult]:
    """Convenience helper to embed Milestone 2 chunks with default Settings."""
    active_service = service or GeminiEmbeddingService()
    return active_service.embed_chunks(chunks)

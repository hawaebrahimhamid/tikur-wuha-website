"""Mocked unit tests for the Gemini embedding service (zero real API calls)."""

import logging
from types import SimpleNamespace
from unittest.mock import MagicMock

from google.genai import errors as genai_errors
from google.genai import types as genai_types
import httpx
import pytest

from app.core.config import get_settings
from app.services import embeddings as embedding_module
from app.services.chunking import chunk_markdown_document
from app.services.embeddings import (
    DEFAULT_EMBEDDING_MODEL,
    REQUIRED_EMBEDDING_DIMENSIONS,
    ChunkEmbeddingResult,
    EmbeddingAPIError,
    EmbeddingConfig,
    EmbeddingConfigurationError,
    EmbeddingResult,
    EmbeddingTaskType,
    EmbeddingValidationError,
    GeminiEmbeddingService,
    create_genai_client,
    embed_chunks,
    embed_document,
    embed_query,
    get_gemini_api_key,
)


def _make_fake_response(vectors: list[list[float]]) -> SimpleNamespace:
    return SimpleNamespace(
        embeddings=[SimpleNamespace(values=vec) for vec in vectors]
    )


def _sample_vector(value: float = 0.02, dims: int = REQUIRED_EMBEDDING_DIMENSIONS) -> list[float]:
    return [value] * dims


def test_embedding_config_defaults_and_validation() -> None:
    cfg = EmbeddingConfig()
    assert cfg.model == DEFAULT_EMBEDDING_MODEL == "gemini-embedding-001"
    assert cfg.dimensions == REQUIRED_EMBEDDING_DIMENSIONS == 768

    with pytest.raises(EmbeddingConfigurationError):
        EmbeddingConfig(dimensions=3072)
    with pytest.raises(EmbeddingConfigurationError):
        EmbeddingConfig(model="   ")
    with pytest.raises(EmbeddingConfigurationError):
        EmbeddingConfig(timeout_seconds=0)
    with pytest.raises(EmbeddingConfigurationError):
        EmbeddingConfig(max_retries=-1)
    with pytest.raises(EmbeddingConfigurationError):
        EmbeddingConfig(batch_size=0)


def test_missing_api_key_raises_configuration_error(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.delenv("GEMINI_API_KEY", raising=False)
    get_settings.cache_clear()
    monkeypatch.setattr(get_settings(), "GEMINI_API_KEY", None)

    try:
        with pytest.raises(EmbeddingConfigurationError) as exc_info:
            get_gemini_api_key()
        assert "GEMINI_API_KEY" in str(exc_info.value)

        with pytest.raises(EmbeddingConfigurationError):
            GeminiEmbeddingService().embed_query("How deep can TWWD drill?")
    finally:
        get_settings.cache_clear()


def test_create_genai_client_uses_key_and_ms_timeout_without_leaking_secret(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    fake_secret = "fake-test-secret-key-99999"
    captured: dict[str, object] = {}

    def fake_client_cls(*, api_key: str, http_options: genai_types.HttpOptions) -> SimpleNamespace:
        captured["api_key"] = api_key
        captured["timeout"] = http_options.timeout
        return SimpleNamespace()

    monkeypatch.setattr(embedding_module.genai, "Client", fake_client_cls)
    create_genai_client(fake_secret, timeout_seconds=12.5)

    assert captured["api_key"] == fake_secret
    assert captured["timeout"] == 12500


def test_embed_document_and_query_use_correct_task_types_and_768_dimensions() -> None:
    mock_client = MagicMock()
    mock_client.models.embed_content.side_effect = [
        _make_fake_response([_sample_vector(0.11)]),
        _make_fake_response([_sample_vector(0.22)]),
    ]
    service = GeminiEmbeddingService(client=mock_client)

    doc_result = embed_document(
        "TWWD operates a PRD drilling rig rated up to 750 m.",
        title="TWWD Equipment",
        service=service,
    )
    query_result = embed_query("How deep can TWWD drill?", service=service)

    assert isinstance(doc_result, EmbeddingResult)
    assert doc_result.model == "gemini-embedding-001"
    assert doc_result.dimensions == 768
    assert len(doc_result.values) == 768
    assert doc_result.task_type == EmbeddingTaskType.RETRIEVAL_DOCUMENT

    assert isinstance(query_result, EmbeddingResult)
    assert query_result.model == "gemini-embedding-001"
    assert query_result.dimensions == 768
    assert len(query_result.values) == 768
    assert query_result.task_type == EmbeddingTaskType.RETRIEVAL_QUERY

    doc_call = mock_client.models.embed_content.call_args_list[0].kwargs
    assert doc_call["model"] == "gemini-embedding-001"
    assert doc_call["config"].task_type == "RETRIEVAL_DOCUMENT"
    assert doc_call["config"].output_dimensionality == 768
    assert doc_call["config"].title == "TWWD Equipment"

    query_call = mock_client.models.embed_content.call_args_list[1].kwargs
    assert query_call["model"] == "gemini-embedding-001"
    assert query_call["config"].task_type == "RETRIEVAL_QUERY"
    assert query_call["config"].output_dimensionality == 768
    assert query_call["config"].title is None


def test_english_and_amharic_inputs_supported() -> None:
    mock_client = MagicMock()
    mock_client.models.embed_content.side_effect = [
        _make_fake_response([_sample_vector(0.05)]),
        _make_fake_response([_sample_vector(0.06)]),
    ]
    service = GeminiEmbeddingService(client=mock_client)

    amharic_doc = "ጥቁር ውሃ የውሃ ጉድጓድ ቁፋሮ እስከ 750 ሜትር ጥልቀት የመቆፈር አቅም አለው።"
    amharic_query = "ጥቁር ውሃ እስከ ስንት ሜትር ይቆፍራል?"

    res_doc = service.embed_document(amharic_doc, title="የኩባንያ መረጃ")
    res_query = service.embed_query(amharic_query)

    assert len(res_doc.values) == 768
    assert len(res_query.values) == 768
    assert mock_client.models.embed_content.call_args_list[0].kwargs["contents"] == amharic_doc
    assert mock_client.models.embed_content.call_args_list[1].kwargs["contents"] == amharic_query


def test_empty_inputs_raise_validation_error_without_calling_api() -> None:
    mock_client = MagicMock()
    service = GeminiEmbeddingService(client=mock_client)

    for bad_text in ("", "   \n\t "):
        with pytest.raises(EmbeddingValidationError):
            service.embed_document(bad_text)
        with pytest.raises(EmbeddingValidationError):
            service.embed_query(bad_text)

    with pytest.raises(EmbeddingValidationError):
        service.embed_documents([])
    with pytest.raises(EmbeddingValidationError):
        service.embed_documents(["valid text", "   "])
    with pytest.raises(EmbeddingValidationError):
        service.embed_chunks([])

    mock_client.models.embed_content.assert_not_called()


def test_invalid_response_dimensions_and_non_finite_values_rejected() -> None:
    mock_client = MagicMock()
    mock_client.models.embed_content.side_effect = [
        _make_fake_response([_sample_vector(0.1, dims=3072)]),
        _make_fake_response([]),
        _make_fake_response([[float("nan")] * 768]),
    ]
    service = GeminiEmbeddingService(client=mock_client)

    with pytest.raises(EmbeddingValidationError, match="768"):
        service.embed_query("Wrong dims")

    with pytest.raises(EmbeddingValidationError, match="Expected 1"):
        service.embed_query("Missing embedding entry")

    with pytest.raises(EmbeddingValidationError, match="Non-finite"):
        service.embed_query("NaN embedding")


def test_transient_server_and_timeout_errors_retry_then_succeed(
    caplog: pytest.LogCaptureFixture,
) -> None:
    caplog.set_level(logging.WARNING, logger="twwd.embeddings")
    sleep_calls: list[float] = []

    mock_client = MagicMock()
    mock_client.models.embed_content.side_effect = [
        genai_errors.ServerError(503, {"error": {"message": "Service unavailable", "status": "UNAVAILABLE"}}),
        httpx.ReadTimeout("timed out"),
        _make_fake_response([_sample_vector(0.33)]),
    ]

    service = GeminiEmbeddingService(
        client=mock_client,
        config=EmbeddingConfig(max_retries=2, retry_backoff_seconds=0.25),
        sleep_fn=sleep_calls.append,
    )
    result = service.embed_query("Retry test query")

    assert len(result.values) == 768
    assert mock_client.models.embed_content.call_count == 3
    assert sleep_calls == [0.25, 0.5]
    assert any("Transient Gemini embedding failure" in rec.message for rec in caplog.records)


def test_transient_429_exhausting_retries_raises_embedding_api_error() -> None:
    sleep_calls: list[float] = []
    mock_client = MagicMock()
    mock_client.models.embed_content.side_effect = genai_errors.ClientError(
        429,
        {"error": {"message": "Quota exceeded", "status": "RESOURCE_EXHAUSTED"}},
    )

    service = GeminiEmbeddingService(
        client=mock_client,
        config=EmbeddingConfig(max_retries=2, retry_backoff_seconds=0.1),
        sleep_fn=sleep_calls.append,
    )

    with pytest.raises(EmbeddingAPIError) as exc_info:
        service.embed_document("Rate limit test")

    assert exc_info.value.status_code == 429
    assert exc_info.value.retryable is True
    assert mock_client.models.embed_content.call_count == 3
    assert sleep_calls == [0.1, 0.2]


def test_non_retryable_client_error_fails_fast_and_does_not_leak_api_key(
    caplog: pytest.LogCaptureFixture,
) -> None:
    caplog.set_level(logging.DEBUG, logger="twwd.embeddings")
    secret = "AIzaFakeSecretShouldNeverAppearInLogsOrExceptions"
    sleep_calls: list[float] = []

    mock_client = MagicMock()
    mock_client.models.embed_content.side_effect = genai_errors.ClientError(
        403,
        {"error": {"message": "API key invalid", "status": "PERMISSION_DENIED"}},
    )

    service = GeminiEmbeddingService(
        client=mock_client,
        api_key=secret,
        config=EmbeddingConfig(max_retries=3, retry_backoff_seconds=0.5),
        sleep_fn=sleep_calls.append,
    )

    with pytest.raises(EmbeddingAPIError) as exc_info:
        service.embed_query("Auth failure test")

    assert exc_info.value.status_code == 403
    assert exc_info.value.retryable is False
    assert mock_client.models.embed_content.call_count == 1
    assert sleep_calls == []
    assert secret not in str(exc_info.value)
    assert all(secret not in rec.getMessage() for rec in caplog.records)


def test_embed_chunks_batches_milestone_2_chunks_by_title() -> None:
    markdown = """# TWWD Profile

## Overview

TWWD drills deep water boreholes across Ethiopia up to 750 m rated depth.
"""
    chunks = chunk_markdown_document(markdown, source_path="knowledge_base/profile.md")
    assert len(chunks) == 1

    mock_client = MagicMock()
    mock_client.models.embed_content.return_value = _make_fake_response(
        [_sample_vector(0.42)]
    )
    service = GeminiEmbeddingService(client=mock_client)

    embedded = embed_chunks(chunks, service=service)
    assert len(embedded) == 1
    assert isinstance(embedded[0], ChunkEmbeddingResult)
    assert embedded[0].chunk == chunks[0]
    assert len(embedded[0].embedding) == 768
    assert embedded[0].task_type == EmbeddingTaskType.RETRIEVAL_DOCUMENT
    call_kwargs = mock_client.models.embed_content.call_args.kwargs
    assert call_kwargs["config"].title == "TWWD Profile"
    assert call_kwargs["config"].task_type == "RETRIEVAL_DOCUMENT"


def test_embed_chunks_splits_batches_by_batch_size_and_document_title() -> None:
    chunks_doc_a = [
        chunk_markdown_document(f"# Doc A\n\nPassage {i}.", source_path="a.md")[0]
        for i in range(3)
    ]
    chunks_doc_b = chunk_markdown_document("# Doc B\n\nOther doc.", source_path="b.md")
    all_chunks = [*chunks_doc_a, *chunks_doc_b]

    mock_client = MagicMock()
    mock_client.models.embed_content.side_effect = [
        _make_fake_response([_sample_vector(0.1), _sample_vector(0.2)]),
        _make_fake_response([_sample_vector(0.3)]),
        _make_fake_response([_sample_vector(0.4)]),
    ]
    service = GeminiEmbeddingService(
        client=mock_client,
        config=EmbeddingConfig(batch_size=2),
    )

    embedded = service.embed_chunks(all_chunks)
    assert len(embedded) == 4
    assert mock_client.models.embed_content.call_count == 3
    assert mock_client.models.embed_content.call_args_list[0].kwargs["config"].title == "Doc A"
    assert len(mock_client.models.embed_content.call_args_list[0].kwargs["contents"]) == 2
    assert mock_client.models.embed_content.call_args_list[1].kwargs["config"].title == "Doc A"
    assert mock_client.models.embed_content.call_args_list[2].kwargs["config"].title == "Doc B"

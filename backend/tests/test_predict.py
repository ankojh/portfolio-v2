import math
from types import SimpleNamespace
from unittest.mock import AsyncMock, Mock

import httpx
import pytest
from fastapi import HTTPException
from openai import OpenAIError

from app.config import Settings
from app.db import get_session
from app.main import create_app
from app.rag import RetrievedChunk
from app.services import predict

# Retrieval and the model are mocked: no credentials, database or network are needed.


def token(text, logprob, alternatives=()):
    return SimpleNamespace(
        token=text,
        logprob=logprob,
        top_logprobs=[SimpleNamespace(token=alt, logprob=lp) for alt, lp in alternatives],
    )


def test_normalize_word_accepts_one_word_and_rejects_anything_else():
    assert predict.normalize_word("  Product ") == "Product"
    assert predict.normalize_word("don't") == "don't"
    for bad in ["", "two words", "42", "<script>", "a" * 40, "hello!"]:
        with pytest.raises(HTTPException) as raised:
            predict.normalize_word(bad)
        assert raised.value.status_code == 400


def test_words_from_logprobs_groups_pieces_and_keeps_the_models_candidates():
    tokens = [
        token("management", math.log(0.6), [("management", math.log(0.6)), ("decisions", math.log(0.2)), ("work", math.log(0.1))]),
        token(" decis", math.log(0.5), [(" decis", math.log(0.5)), (" choices", math.log(0.3)), (" calls", math.log(0.1))]),
        token("ions", math.log(0.99)),
        token(" matter", math.log(0.7), [(" matter", math.log(0.7)), (" count", math.log(0.2)), (".", math.log(0.05))]),
        token(".", math.log(0.9)),
    ]

    words = predict.words_from_logprobs(tokens, limit=10)

    assert [w.word for w in words] == ["management", "decisions", "matter."]
    # The chosen word is shown whole, first, with its first piece's probability.
    assert [c.word for c in words[1].candidates] == ["decisions", "choices", "calls"]
    assert words[1].candidates[0].p == pytest.approx(0.5, abs=1e-3)
    # Punctuation-only alternatives are not words to offer.
    assert [c.word for c in words[2].candidates] == ["matter.", "count"]
    assert all(c.p is not None and 0 < c.p <= 1 for w in words for c in w.candidates)


def test_words_from_logprobs_stops_at_the_word_limit():
    tokens = [token(f" w{i}", math.log(0.5), [(f" w{i}", math.log(0.5))]) for i in range(20)]
    assert len(predict.words_from_logprobs(tokens, limit=4)) == 4


def test_rate_limiter_counts_per_key_within_the_window():
    limiter = predict.SlidingWindowLimiter()
    assert all(limiter.allow("a", 3, 60, now=t) for t in (0, 1, 2))
    assert not limiter.allow("a", 3, 60, now=3)
    assert limiter.allow("b", 3, 60, now=3)
    assert limiter.allow("a", 3, 60, now=61)


def settings(**overrides):
    values = dict(
        openai_api_key="test",
        openai_predict_model="test-model",
        predict_max_words=10,
        predict_rate_limit_count=20,
        predict_rate_limit_window_minutes=10,
        cors_origins="http://localhost",
    )
    values.update(overrides)
    return Settings(**values)


@pytest.fixture
def app(monkeypatch):
    monkeypatch.setattr(predict, "limiter", predict.SlidingWindowLimiter())
    configured = settings()
    monkeypatch.setattr("app.main.get_settings", lambda: configured)
    application = create_app()

    async def no_session():
        yield Mock()

    application.dependency_overrides[get_session] = no_session
    return application


def completion(tokens, text="management decisions matter."):
    return SimpleNamespace(
        output=[SimpleNamespace(type="message", content=[
            SimpleNamespace(type="output_text", logprobs=tokens)
        ])],
        output_text=text,
        status="completed",
    )


async def post(app, body):
    transport = httpx.ASGITransport(app=app)
    async with httpx.AsyncClient(transport=transport, base_url="http://test") as client:
        return await client.post("/predict", json=body)


async def test_predict_grounds_the_continuation_in_retrieved_notes(monkeypatch, app):
    chunk = RetrievedChunk(id=1, source_path="04_pulley_experience.md", title="Pulley", content="Ankit built the Valuation Platform.", similarity=0.8)
    create = AsyncMock(return_value=completion([
        token("decisions", math.log(0.55), [("decisions", math.log(0.55)), ("thinking", math.log(0.25))]),
        token(".", math.log(0.9)),
    ]))
    client = SimpleNamespace(responses=SimpleNamespace(create=create))
    monkeypatch.setattr(predict, "get_openai_client", lambda _: client)
    monkeypatch.setattr(predict, "create_embedding", AsyncMock(return_value=[0.1, 0.2]))
    retrieve = AsyncMock(return_value=[chunk])
    monkeypatch.setattr(predict, "retrieve_context", retrieve)

    response = await post(app, {"word": "product"})

    assert response.status_code == 200
    assert response.json() == {
        "prompt": "product",
        "words": [{"word": "decisions.", "candidates": [{"word": "decisions.", "p": 0.55}, {"word": "thinking", "p": 0.25}]}],
    }
    retrieve.assert_awaited_once()
    request = create.await_args.kwargs
    assert request["model"] == "test-model"
    assert request["include"] == ["message.output_text.logprobs"]
    assert request["top_logprobs"] >= 3 and request["store"] is False
    assert "Ankit built the Valuation Platform." in request["instructions"]
    assert request["input"] == "product"


async def test_predict_rejects_more_than_one_word_before_any_model_call(monkeypatch, app):
    get_client = Mock()
    monkeypatch.setattr(predict, "get_openai_client", get_client)
    response = await post(app, {"word": "two words"})
    assert response.status_code == 400
    get_client.assert_not_called()


async def test_predict_failures_are_a_safe_503(monkeypatch, app):
    def broken(_):
        raise OpenAIError("synthetic-private-upstream-detail")

    monkeypatch.setattr(predict, "get_openai_client", broken)
    monkeypatch.setattr(predict.logger, "exception", Mock())
    response = await post(app, {"word": "product"})
    assert response.status_code == 503
    assert "synthetic-private-upstream-detail" not in response.text


async def test_predict_is_rate_limited_per_visitor(monkeypatch, app):
    monkeypatch.setattr(predict, "limiter", predict.SlidingWindowLimiter())
    monkeypatch.setattr(predict, "get_openai_client", Mock(side_effect=RuntimeError("no key")))
    monkeypatch.setattr(predict.logger, "exception", Mock())
    statuses = [(await post(app, {"word": "product"})).status_code for _ in range(21)]
    assert statuses[:20] == [503] * 20
    assert statuses[20] == 429


async def test_predict_without_logprobs_still_returns_the_words(monkeypatch, app):
    create = AsyncMock(return_value=completion(None, text="decisions matter."))
    client = SimpleNamespace(responses=SimpleNamespace(create=create))
    monkeypatch.setattr(predict, "get_openai_client", lambda _: client)
    monkeypatch.setattr(predict, "create_embedding", AsyncMock(return_value=[0.1]))
    monkeypatch.setattr(predict, "retrieve_context", AsyncMock(return_value=[SimpleNamespace(title="Work", content="Product decisions matter.")]))
    response = await post(app, {"word": "product"})
    assert response.status_code == 200
    assert [w["word"] for w in response.json()["words"]] == ["decisions", "matter."]
    assert response.json()["words"][0]["candidates"] == [{"word": "decisions", "p": None}]


def test_standalone_whitespace_separates_numbers_from_words():
    parts = [token(piece, -0.2) for piece in ("over", " ", "1", ",", "800", " valuations", ".")]
    words = predict.words_from_logprobs(parts, limit=10)
    assert [w.word for w in words] == ["over", "1,800", "valuations."]


async def test_empty_index_skips_generation(monkeypatch, app):
    create = AsyncMock()
    client = SimpleNamespace(responses=SimpleNamespace(create=create))
    monkeypatch.setattr(predict, "get_openai_client", lambda _: client)
    monkeypatch.setattr(predict, "create_embedding", AsyncMock(return_value=[0.1]))
    monkeypatch.setattr(predict, "retrieve_context", AsyncMock(return_value=[]))
    response = await post(app, {"word": "product"})
    assert response.status_code == 503
    create.assert_not_awaited()


async def test_does_not_return_an_echo_or_a_truncated_claim(monkeypatch, app):
    create = AsyncMock(side_effect=[
        completion(None, "Dor groups coverage of the same event."),
        completion(None, "is a real-time news globe mapping global events with multi-agent workflows."),
    ])
    client = SimpleNamespace(responses=SimpleNamespace(create=create))
    monkeypatch.setattr(predict, "get_openai_client", lambda _: client)
    monkeypatch.setattr(predict, "create_embedding", AsyncMock(return_value=[0.1]))
    chunk = SimpleNamespace(title="Dor", content="Dor groups news reports.")
    monkeypatch.setattr(predict, "retrieve_context", AsyncMock(return_value=[chunk]))
    response = await post(app, {"word": "Dor"})
    assert response.json()["words"][0]["word"] == "groups"
    # The fixture enforces a hard limit of ten continuation words.
    response = await post(app, {"word": "Dor"})
    assert response.status_code == 503

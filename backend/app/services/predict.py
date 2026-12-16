"""Next-word prediction for the portfolio's background "language model".

A visitor gives one word. We retrieve the portfolio notes closest to it (the same RAG index as
Ask Ankit), ask a model to continue the text from that word using only those notes, and return
the continuation word by word with the model's real top candidates for each word, taken from
its token log-probabilities. Nothing about the visitor's word is stored.
"""

from __future__ import annotations

import logging
import math
import re
import time
from collections import deque
from typing import Any, Optional, Sequence

from fastapi import HTTPException, Request, status
from openai import OpenAIError
from sqlalchemy.ext.asyncio import AsyncSession

from app.config import Settings
from app.question_events import extract_ip_address
from app.rag import RetrievedChunk, create_embedding, get_openai_client, retrieve_context
from app.schemas import PredictCandidate, PredictedWord, PredictRequest, PredictResponse

logger = logging.getLogger("uvicorn.error")

WORD_PATTERN = re.compile(r"^[A-Za-z][A-Za-z0-9'’\-]{0,31}$")
ONE_WORD_MESSAGE = "Enter a single word, using letters only."
UNAVAILABLE_MESSAGE = "The model is unavailable right now. Please try again in a moment."
CANDIDATES_PER_WORD = 3
CONTEXT_CHAR_LIMIT = 3600

SYSTEM_PROMPT = """You are the language model behind Ankit Ojha's portfolio website.
A visitor gives you one word. Continue the text that begins with that word into one short
sentence about Ankit's work, projects, or background, using only facts from the context.
Reply with the continuation only: the words that come after the visitor's word. No quotes,
labels, lists, or markdown. Use at most {max_words} words and end with a period. If the word
seems unrelated, connect it to Ankit's work as naturally and truthfully as you can.

Context:
{context}"""


class SlidingWindowLimiter:
    """A small per-key rate limit kept in memory (this service runs as one process)."""

    def __init__(self) -> None:
        self._hits: dict[str, deque[float]] = {}

    def allow(self, key: str, limit: int, window_seconds: float, now: Optional[float] = None) -> bool:
        moment = time.monotonic() if now is None else now
        hits = self._hits.setdefault(key, deque())
        while hits and moment - hits[0] >= window_seconds:
            hits.popleft()
        if len(hits) >= limit:
            return False
        hits.append(moment)
        return True


limiter = SlidingWindowLimiter()


def normalize_word(raw: str) -> str:
    word = raw.strip()
    if not WORD_PATTERN.match(word):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=ONE_WORD_MESSAGE)
    return word


def _attr(item: Any, name: str) -> Any:
    return item.get(name) if isinstance(item, dict) else getattr(item, name)


def words_from_logprobs(tokens: Sequence[Any], limit: int) -> list[PredictedWord]:
    """Group generated tokens into words, each with the model's top candidates for that word.

    A token that begins with whitespace (or the very first token) starts a new word; any other
    token continues the current word (sub-word pieces and trailing punctuation). A word's
    candidates come from its first token's top log-probabilities; the chosen candidate is shown
    as the whole word, not just its first piece.
    """

    groups: list[dict[str, Any]] = []
    for token in tokens:
        text = _attr(token, "token")
        if not groups or text[:1].isspace():
            word = text.strip()
            if not word:
                continue
            if len(groups) >= limit:
                break
            groups.append({"word": word, "first": token})
        else:
            groups[-1]["word"] += text.strip()

    predicted: list[PredictedWord] = []
    for group in groups:
        first = group["first"]
        first_piece = _attr(first, "token").strip()
        chosen_p = math.exp(_attr(first, "logprob"))
        candidates: list[PredictCandidate] = [PredictCandidate(word=group["word"], p=round(chosen_p, 4))]
        seen = {first_piece.lower(), group["word"].lower()}
        alternatives = sorted(_attr(first, "top_logprobs") or [], key=lambda alt: -_attr(alt, "logprob"))
        for alternative in alternatives:
            piece = _attr(alternative, "token").strip()
            if not piece or not any(ch.isalnum() for ch in piece) or piece.lower() in seen:
                continue
            seen.add(piece.lower())
            candidates.append(PredictCandidate(word=piece, p=round(math.exp(_attr(alternative, "logprob")), 4)))
            if len(candidates) >= CANDIDATES_PER_WORD:
                break
        predicted.append(PredictedWord(word=group["word"], candidates=candidates))
    return predicted


def words_from_text(text: str, limit: int) -> list[PredictedWord]:
    """Fallback when the model returns no log-probabilities: the words, without candidates."""

    return [
        PredictedWord(word=word, candidates=[PredictCandidate(word=word, p=None)])
        for word in text.split()[:limit]
    ]


def build_context(chunks: list[RetrievedChunk]) -> str:
    context = "\n\n".join(f"[{chunk.title}]\n{chunk.content}" for chunk in chunks)
    return context[:CONTEXT_CHAR_LIMIT]


async def handle_predict_request(
    *,
    payload: PredictRequest,
    request: Request,
    session: AsyncSession,
    settings: Settings,
) -> PredictResponse:
    word = normalize_word(payload.word)

    key = extract_ip_address(request) or "unknown"
    window = settings.predict_rate_limit_window_minutes * 60
    if not limiter.allow(key, settings.predict_rate_limit_count, window):
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail="The model needs a short break. Please try again in a few minutes.",
        )

    try:
        client = get_openai_client(settings)
        embedding = await create_embedding(client, settings, word)
        chunks = await retrieve_context(session, settings, word, embedding)
        completion = await client.chat.completions.create(
            model=settings.openai_predict_model,
            messages=[
                {
                    "role": "system",
                    "content": SYSTEM_PROMPT.format(
                        max_words=settings.predict_max_words, context=build_context(chunks)
                    ),
                },
                {"role": "user", "content": word},
            ],
            max_completion_tokens=48,
            temperature=0,
            logprobs=True,
            top_logprobs=5,
        )
    except (RuntimeError, OpenAIError) as error:
        logger.exception("Next-word prediction unavailable")
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE, detail=UNAVAILABLE_MESSAGE
        ) from error

    choice = completion.choices[0]
    tokens = choice.logprobs.content if choice.logprobs and choice.logprobs.content else None
    if tokens:
        words = words_from_logprobs(tokens, settings.predict_max_words)
    else:
        words = words_from_text(choice.message.content or "", settings.predict_max_words)
    if not words:
        raise HTTPException(status_code=status.HTTP_503_SERVICE_UNAVAILABLE, detail=UNAVAILABLE_MESSAGE)
    return PredictResponse(prompt=word, words=words)

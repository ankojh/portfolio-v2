from typing import Any, Literal, Optional

from pydantic import BaseModel, Field


class ChatTurn(BaseModel):
    role: Literal["user", "assistant"]
    content: str = Field(min_length=1, max_length=4000)


class AskRequest(BaseModel):
    question: str = Field(min_length=3, max_length=10000)
    history: list[ChatTurn] = Field(default_factory=list, max_length=12)
    client_metadata: dict[str, Any] = Field(default_factory=dict)


class ResumeDownloadRequest(BaseModel):
    resume_url: str = Field(min_length=1, max_length=2000)
    client_metadata: dict[str, Any] = Field(default_factory=dict)


class ResumeDownloadResponse(BaseModel):
    id: int


class TopQuestionResponse(BaseModel):
    question: str
    asked_count: int


class TopQuestionsResponse(BaseModel):
    questions: list[TopQuestionResponse]


class IngestResponse(BaseModel):
    files_indexed: int
    chunks_indexed: int
    chunks_embedded: int = 0
    chunks_deleted: int = 0


class PredictRequest(BaseModel):
    word: str = Field(min_length=1, max_length=40)


class PredictCandidate(BaseModel):
    word: str
    # The model's probability for this word; None when the model gave no log-probabilities.
    p: Optional[float] = None


class PredictedWord(BaseModel):
    word: str
    # The chosen word first, then the model's runners-up.
    candidates: list[PredictCandidate]


class PredictResponse(BaseModel):
    prompt: str
    words: list[PredictedWord]

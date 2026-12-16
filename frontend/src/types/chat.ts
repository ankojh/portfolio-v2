export type HealthResponse = {
  status: "ok" | "degraded";
  database: "ok" | "unavailable";
  app_version: string;
};

export type TopQuestionsResponse = {
  questions: Array<{
    question: string;
    asked_count: number;
  }>;
};

export type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

export type ChatHistoryTurn = Pick<ChatMessage, "role" | "content">;

/** The background model's continuation of a visitor's word: each next word with the model's candidates. */
export type PredictResponse = {
  prompt: string;
  words: Array<{
    word: string;
    /** The chosen word first, then the runners-up; p is null when the model gave no probabilities. */
    candidates: Array<{ word: string; p: number | null }>;
  }>;
};

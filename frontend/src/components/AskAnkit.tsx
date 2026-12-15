import { type FormEvent, type KeyboardEvent, useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";

import { ServiceHealth } from "@/components/ServiceHealth";
import { askSuggestions } from "@/content/site";
import { useAutosizeTextarea } from "@/hooks/useAutosizeTextarea";
import { usePortfolioChat } from "@/hooks/usePortfolioChat";
import { cn } from "@/lib/utils";

/**
 * Ask Ankit, embedded in the contact section. The site has to read clearly
 * without it, so it stays compact until someone asks a question.
 */
export function AskAnkit({ onError }: { onError: (message: string) => void }) {
  const { messages, submitQuestion, retryQuestion, chatError, waiting, askMutation } = usePortfolioChat({ onError });
  const pending = askMutation.isPending;
  const conversation = messages.filter((message) => message.id !== "initial");
  const suggestions = askSuggestions.slice(0, 3);

  const [slow, setSlow] = useState(false);
  useEffect(() => {
    setSlow(false);
    if (!pending) return;
    const timer = setTimeout(() => setSlow(true), 8_000);
    return () => clearTimeout(timer);
  }, [pending]);

  const logRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const log = logRef.current;
    if (log) {
      log.scrollTop = log.scrollHeight;
    }
  }, [messages, pending]);

  return (
    <div className="rounded-md border border-rule bg-paper p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-serif text-[28px] font-normal leading-tight">Ask my notes</h3>
        <ServiceHealth />
      </div>

      <p className="mt-2 text-sm leading-relaxed text-quiet">Answers come only from notes I wrote about my work, with sources. Off-topic questions are declined.</p>

      {conversation.length > 0 && (
        <div
          ref={logRef}
          role="log"
          aria-live="polite"
          aria-label="Conversation"
          className="mt-4 flex max-h-[360px] flex-col gap-3 overflow-y-auto pr-1"
        >
          {conversation.map((message) => (
            <p
              key={message.id}
              className={cn(
                "max-w-[88%] whitespace-pre-wrap px-3.5 py-3 text-sm leading-relaxed",
                message.role === "user"
                  ? "self-end rounded-[14px_14px_4px_14px] bg-ink text-ground"
                  : "self-start rounded-[14px_14px_14px_4px] border border-[#34302A] bg-sand text-ink",
              )}
            >
              {message.content}
            </p>
          ))}
          {pending && waiting && (
            <p className="self-start rounded-[14px_14px_14px_4px] border border-[#34302A] bg-sand px-3.5 py-3 text-sm text-quiet">
              {slow ? "The service may be waking up. Your question is still on its way…" : "Thinking…"}
            </p>
          )}
        </div>
      )}

      {chatError && <div role="alert" className="mt-4 rounded-xl border border-rule bg-paper p-3 text-sm leading-relaxed">
        <p>{chatError}</p>
        <button type="button" className="text-link mt-2 min-h-9" onClick={retryQuestion} disabled={pending}>Retry question <span aria-hidden="true">↻</span></button>
      </div>}

      <AskComposer disabled={pending} onSubmit={submitQuestion} />

      {conversation.length === 0 && (
        <div className="mt-3.5 flex flex-wrap gap-2">
          {suggestions.map((question) => (
            <button
              key={question}
              type="button"
              disabled={pending}
              onClick={() => submitQuestion(question)}
              className="min-h-9 rounded-full border border-rule bg-paper px-3 text-left text-[12.5px] font-medium text-body transition-colors hover:border-ink hover:text-ink disabled:opacity-60"
            >
              {question}
            </button>
          ))}
        </div>
      )}

      <p className="mt-3.5 text-xs leading-relaxed text-quiet">
        Questions are stored to improve answers, so please don’t share anything private.
      </p>
    </div>
  );
}

function AskComposer({
  disabled,
  onSubmit,
}: {
  disabled: boolean;
  onSubmit: (question: string) => boolean;
}) {
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const [question, setQuestion] = useState("");
  useAutosizeTextarea(textareaRef, question, 4);

  function submit() {
    if (onSubmit(question)) {
      setQuestion("");
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    submit();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) {
      return;
    }
    event.preventDefault();
    submit();
  }

  return (
    <form className="mt-4" onSubmit={handleSubmit}>
      <label htmlFor="ask-question" className="label text-[10.5px]">
        Your question
      </label>
      <div className="mt-2 flex items-end gap-2">
        <textarea
          id="ask-question"
          ref={textareaRef}
          rows={1}
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="e.g. What did Ankit own at Pulley?"
          className="min-h-[46px] min-w-0 flex-1 resize-none rounded-xl border border-[#34302A] bg-ground px-3.5 py-3 text-[15px] leading-5 text-ink outline-none placeholder:text-quiet focus-visible:border-terra"
        />
        <button
          type="submit"
          disabled={disabled || !question.trim()}
          aria-label="Send question"
          className="flex size-[46px] shrink-0 items-center justify-center rounded-full bg-ink text-ground transition-colors hover:bg-white disabled:opacity-40"
        >
          <ArrowUp className="size-[18px]" />
        </button>
      </div>
    </form>
  );
}

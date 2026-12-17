import { useCallback, useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";
import { ArrowRight, X } from "lucide-react";

import { useSceneMotion } from "@/components/visuals/sceneControl";
import { predictNext, PredictionLimitError } from "@/lib/api";
import { previewFor, shuffledSamples } from "@/lib/predictionSamples";
import type { PredictResponse } from "@/types/chat";
import "@/styles/prediction.css";

type Run = { id: number; source: "Sample" | "Live" | "Offline" | "Limited"; line: PredictResponse };
const nodes = [0, 1, 2, 3];

function Network({ step }: { step: number }) {
  // A schematic path through the layers, independent of the real token scores.
  const path = [step % 4, (step * 3 + 1) % 4, (step + 3) % 4, 0];
  return <svg viewBox="0 0 74 48" aria-hidden="true">
    {nodes.slice(0, 3).map(layer => (
      <g key={layer} transform={`translate(${4 + layer * 22} 4)`}>
        {nodes.map(a => nodes.map(b => (
          <line key={a * 4 + b} x1="0" x2="22" y1={a * 13} y2={b * 13}
            className={a === path[layer] && b === path[layer + 1] ? "lit" : ""} />
        )))}
      </g>
    ))}
    {nodes.map(layer => nodes.map(row => (
      <circle key={layer * 4 + row} cx={4 + layer * 22} cy={4 + row * 13}
        r="2.1" className={row === path[layer] ? "lit" : ""} />
    )))}
  </svg>;
}

function Trace({ line, source, playing, reduced, advance }: {
  line: PredictResponse; source?: Run["source"]; playing: boolean; reduced: boolean; advance: () => void;
}) {
  const { prompt, words } = line;
  const [count, setCount] = useState(source === "Sample" ? 1 : 0);
  const shown = reduced ? words.length : count;
  const done = shown >= words.length;
  const next = words[Math.min(shown, words.length - 1)];
  const delay = source === "Sample" ? 80 : source ? 145 : 250;

  useEffect(() => {
    if (!playing || (done && source === "Sample")) return;
    const timer = window.setTimeout(
      () => done ? advance() : setCount(n => n + 1),
      done ? (source ? 6500 : 4400) : delay,
    );
    return () => window.clearTimeout(timer);
  }, [playing, count, delay, done, advance, source]);

  const status = source === "Offline" ? "Offline · sample"
    : source === "Limited" ? "Limit · sample" : source;
  const length = prompt.length + words.reduce((n, item) => n + item.word.length + 1, 0);
  const rest = words.slice(shown).map(item => " " + item.word).join("");
  return <>
    <span className="prediction-line" data-done={done} data-rest={rest}
      style={{ "--letters": length } as CSSProperties}>
      {prompt}
      {words.slice(0, shown).map(({ word }, i) => <span key={i}> {word}</span>)}
    </span>
    <span className="prediction-detail">
      <Network step={shown} />
      {status && <span className="prediction-source">{status}</span>}
      {next.candidates.map(({ word, p }) => (
        <span className="prediction-candidate" key={word}>
          <span>{word}</span>
          <i>{p !== null && <i style={{ width: (p * 100) + "%" }} />}</i>
          <span>{p === null ? "—" : p < 0.005 ? "<.01" : p.toFixed(2)}</span>
        </span>
      ))}
    </span>
    <span role="status" className="sr-only">
      {source === "Live" && done && [prompt, ...words.map(item => item.word)].join(" ")}
      {source === "Sample" && "Showing an example while the model responds."}
      {source === "Offline" && "Live prediction unavailable. Showing a saved example."}
      {source === "Limited" && "Prediction limit reached. Try again in a few minutes."}
    </span>
  </>;
}

export function WordPrediction() {
  const { element, alive, reduced } = useSceneMotion();
  const [deck, setDeck] = useState(() => shuffledSamples());
  const [side, setSide] = useState<"left" | "right">("left");
  const [run, setRun] = useState<Run>();
  const [editing, setEditing] = useState(false);
  const [invalid, setInvalid] = useState(false);
  const request = useRef<AbortController>();
  const sequence = useRef(0);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => () => request.current?.abort(), []);

  const advance = useCallback(() => {
    setRun(undefined);
    setSide(current => current === "left" ? "right" : "left");
    setDeck(current => current.length > 1 ? current.slice(1) : shuffledSamples(current[0]));
  }, []);

  function close(restoreFocus = true) {
    setInvalid(false);
    setEditing(false);
    if (restoreFocus) requestAnimationFrame(() => trigger.current?.focus({ preventScroll: true }));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const word = String(new FormData(event.currentTarget).get("word")).trim();
    if (!/^[A-Za-z][A-Za-z0-9'’-]{0,31}$/.test(word)) {
      setInvalid(true);
      return;
    }
    close(false);
    request.current?.abort();
    const controller = new AbortController();
    request.current = controller;
    const id = ++sequence.current;
    const sample = previewFor(word);
    setRun({ id, source: "Sample", line: sample });
    try {
      const line = await predictNext(word, controller.signal);
      if (!line.words.length) throw new Error("Empty prediction");
      if (!controller.signal.aborted) setRun({ id, source: "Live", line });
    } catch (error) {
      if (controller.signal.aborted) return;
      const limited = error instanceof PredictionLimitError;
      setRun({ id, source: limited ? "Limited" : "Offline", line: sample });
    }
  }

  const line = run?.line ?? deck[0];
  return (
    <div ref={element} className="prediction" role="group" aria-label="Next-word prediction"
      data-margin={!editing && !run ? side : undefined}
      data-playing={alive && !editing} data-source={run?.source ?? "idle"}>
      <button className="prediction-text" type="button" ref={trigger} hidden={editing}
        aria-label="Try a word" onClick={() => setEditing(true)}>
        <Trace key={run ? run.id + (run.source === "Live" ? "-live" : "-sample") : deck.length}
          line={line} source={run?.source} playing={alive && !editing} reduced={reduced} advance={advance} />
      </button>
      {editing && (
        <form onSubmit={submit} onKeyDown={event => { if (event.key === "Escape") close(); }}
          onPointerDown={event => {
            // Some browsers blur the input before a tapped button receives its click.
            if ((event.target as Element).closest("button")) event.preventDefault();
          }}
          onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) close(false); }}>
          <Network step={0} />
          <input name="word" aria-label="One starting word" placeholder="Start with one word" autoFocus
            autoComplete="off" autoCapitalize="none" enterKeyHint="go" maxLength={32}
            aria-invalid={invalid} onChange={() => setInvalid(false)} />
          <button aria-label="Predict next words"><ArrowRight size={16} /></button>
          <button type="button" aria-label="Cancel" onClick={() => close()}><X size={15} /></button>
          {invalid && <span role="alert">Enter one word starting with a letter.</span>}
        </form>
      )}
    </div>
  );
}

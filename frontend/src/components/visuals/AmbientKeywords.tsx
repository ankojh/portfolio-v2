import { useLayoutEffect, useRef, useState } from "react";

const keywords = [
  "Discovery", "Prototyping", "Workflows", "Analytics", "Product", "Design",
  "Engineering", "Startups", "Automation", "Health", "Fintech", "Leadership",
  "Valuations", "Equity", "Onboarding", "Operations", "Research", "Testing",
  "Pulley", "Mochi", "Zoho", "Dor", "Hush", "Focus", "Transformer", "Attention",
  "Agents", "AI", "Retrieval", "React", "Python", "TypeScript", "Swift",
  "PostgreSQL", "Playwright", "PostHog", "FullStory", "PyTorch", "Embeddings",
];

function pick(exclude: string[]) {
  const choices = keywords.filter(word => !exclude.includes(word));
  return choices[Math.floor(Math.random() * choices.length)];
}

function initialWords() {
  const words: string[] = [];
  while (words.length < 3) words.push(pick(words));
  return words;
}

function reserveWord(box: DOMRect) {
  return new DOMRect(box.left - 48, box.top - 36, box.width + 96, box.height + 72);
}

// Sample the actual gaps in the rendered introduction. Measure the text inside
// the heading and kicker, since their block boxes span the whole column.
function layout(field: HTMLElement, changed?: HTMLElement) {
  const hero = field.closest(".g-hero");
  if (!hero) return;
  const area = field.getBoundingClientRect();
  const blocked = Array.from(hero.querySelectorAll(".g-hero-portrait, .g-hero-copy > *, .kicker, h1"), item => {
    if (!item.matches(".kicker, h1")) return item.getBoundingClientRect();
    const range = document.createRange();
    range.selectNodeContents(item);
    return range.getBoundingClientRect();
  });
  const labels = Array.from(field.querySelectorAll<HTMLElement>(".ambient-keyword"));
  if (changed) {
    // Leave every other visible word exactly where it was.
    for (const label of labels) {
      if (label !== changed && label.style.visibility === "visible" && label.offsetWidth) {
        blocked.push(reserveWord(label.getBoundingClientRect()));
      }
    }
  }

  for (const label of changed ? [changed] : labels) {
    const { width, height } = label.getBoundingClientRect();
    if (!width || !height) continue;
    label.style.visibility = "hidden";
    if (width > area.width || height > area.height) continue;
    // Narrow screens may have room only just above or below the introduction.
    const maxY = area.height - height;
    for (let attempt = 0; attempt < 60; attempt++) {
      const x = Math.random() * (area.width - width);
      const y = attempt < 48 ? Math.random() * maxY : (attempt % 2) * maxY;
      const left = area.left + x, top = area.top + y;
      if (blocked.some(box => left < box.right + 12 && left + width > box.left - 12 &&
        top < box.bottom + 8 && top + height > box.top - 8)) continue;
      label.style.left = x + "px";
      label.style.top = y + "px";
      label.style.visibility = "visible";
      blocked.push(reserveWord(new DOMRect(left, top, width, height)));
      break;
    }
  }
}

export function AmbientKeywords() {
  const [words, setWords] = useState(initialWords);
  const field = useRef<HTMLSpanElement>(null);
  const changed = useRef<HTMLElement>();

  useLayoutEffect(() => {
    const node = field.current!;
    layout(node, changed.current);
    changed.current = undefined;
  }, [words]);

  useLayoutEffect(() => {
    const node = field.current!;
    const reflow = () => layout(node);
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(reflow);
    observer?.observe(node);
    document.fonts?.addEventListener("loadingdone", reflow);
    return () => {
      observer?.disconnect();
      document.fonts?.removeEventListener("loadingdone", reflow);
    };
  }, []);

  return <span ref={field} className="ambient-keywords" aria-hidden="true">
    {words.map((word, index) => (
      <span key={index} className="ambient-keyword" onAnimationIteration={event => {
        changed.current = event.currentTarget;
        const next = pick(words);
        setWords(current => current.map((value, i) => i === index ? next : value));
      }}>{word}</span>
    ))}
  </span>;
}

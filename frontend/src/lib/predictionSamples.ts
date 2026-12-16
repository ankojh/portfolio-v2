import traces from "@/data/predictions.json";
import type { PredictResponse } from "@/types/chat";

// One row per continuation word. Store the chosen token's probability followed by
// up to two [alternative, probability] pairs. The sentence supplies the chosen words.
export const samples: PredictResponse[] = Object.entries(traces).map(([sentence, rows]) => {
  const [prompt, ...tail] = sentence.split(" ");
  const words = tail.map((word, index) => {
    const [p, ...alternatives] = rows[index];
    const candidates = [{ word, p: typeof p === "number" ? p : null }];
    for (let i = 0; i < alternatives.length; i += 2) {
      const token = alternatives[i], probability = alternatives[i + 1];
      if (typeof token === "string" && typeof probability === "number") {
        candidates.push({ word: token, p: probability });
      }
    }
    return { word, candidates };
  });
  return { prompt, words };
});

export function shuffledSamples(previous?: PredictResponse) {
  const deck = samples.slice();
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  if (deck[0] === previous) [deck[0], deck[1]] = [deck[1], deck[0]];
  return deck;
}

// Start a saved prediction synchronously while retrieval and inference run.
// Keep the whole sentence when the seed only occurs in the middle of an example.
export function previewFor(seed: string) {
  const key = seed.toLowerCase();
  const match = samples.find(line => line.prompt.toLowerCase() === key);
  if (match) return { ...match, prompt: seed };
  const related = samples.find(line => [line.prompt, ...line.words.map(w => w.word)]
    .some(token => token.toLowerCase().replace(/[’']s$|[.,]$/g, "") === key));
  const line = related ?? samples[Math.floor(Math.random() * samples.length)];
  return { ...line, prompt: seed + " → " + line.prompt };
}

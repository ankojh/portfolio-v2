// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { predictNext, PredictionLimitError } from "@/lib/api";
import { samples, shuffledSamples } from "@/lib/predictionSamples";
import type { PredictResponse } from "@/types/chat";
import { MotionContext } from "./sceneControl";
import { WordPrediction } from "./WordPrediction";

vi.mock("@/lib/api", async importOriginal => ({
  ...await importOriginal<typeof import("@/lib/api")>(), predictNext: vi.fn(),
}));

const predict = vi.mocked(predictNext);
const line = () => document.querySelector(".prediction-line")!.textContent;
const example: PredictResponse = {
  prompt: "product",
  words: [
    { word: "discovery", candidates: [{ word: "discovery", p: 0.71 }, { word: "strategy", p: 0.22 }] },
    { word: "matters.", candidates: [{ word: "matters.", p: null }] },
  ],
};

function submit(word: string) {
  fireEvent.click(screen.getByRole("button", { name: /Try/ }));
  const input = screen.getByRole("textbox");
  fireEvent.change(input, { target: { value: word } });
  fireEvent.submit(input.closest("form")!);
}

describe("portfolio word predictions", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    predict.mockReset();
  });
  afterEach(() => { cleanup(); vi.useRealTimers(); });

  it("shuffles a full set of distinct examples with aligned model scores", () => {
    const deck = shuffledSamples(samples[0]);
    expect(deck[0]).not.toBe(samples[0]);
    expect(new Set(deck).size).toBe(samples.length);
    expect(samples.length).toBeGreaterThanOrEqual(50);
    for (const { words } of samples) {
      expect(words.at(-1)?.word).toMatch(/\.$/);
      for (const { word, candidates } of words) {
        expect(candidates[0].word).toBe(word);
        expect(candidates.length).toBeLessThanOrEqual(3);
        for (const { p } of candidates) {
          if (p !== null) {
            expect(p).toBeGreaterThanOrEqual(0);
            expect(p).toBeLessThanOrEqual(candidates[0].p!);
          }
        }
      }
    }
  });

  it("lets one complete sentence play before switching margins", () => {
    const { container } = render(<WordPrediction />);
    const margin = () => container.querySelector(".prediction")?.getAttribute("data-margin");
    expect(margin()).toBe("left");
    for (const side of ["right", "left"]) {
      for (let i = 0; i < 20 && !line()?.endsWith("."); i++) {
        act(() => vi.advanceTimersByTime(250));
      }
      expect(line()).toMatch(/\.$/);
      act(() => vi.advanceTimersByTime(4399));
      expect(margin()).not.toBe(side);
      act(() => vi.advanceTimersByTime(1));
      expect(margin()).toBe(side);
    }
    expect(predict).not.toHaveBeenCalled();
  });

  it("animates locally and requires an explicit valid submission", () => {
    render(<WordPrediction />);
    const first = line();
    expect(screen.queryByText("Try a word")).toBeNull();
    act(() => vi.advanceTimersByTime(250));
    expect(line()).not.toEqual(first);
    expect(screen.queryByRole("textbox")).toBeNull();
    submit("two words");
    expect(screen.getByRole("alert").textContent).toMatch(/one word/);
    fireEvent.keyDown(screen.getByRole("textbox"), { key: "Escape" });
    expect(screen.queryByRole("textbox")).toBeNull();
    expect(predict).not.toHaveBeenCalled();
  });

  it("reveals the inline input only after activation and dismisses it on exit", () => {
    render(<WordPrediction />);
    const trigger = screen.getByRole("button", { name: "Try a word" });
    fireEvent.mouseOver(trigger);
    fireEvent.focus(trigger);
    expect(screen.queryByRole("textbox")).toBeNull();
    fireEvent.click(trigger);
    const input = screen.getByRole("textbox");
    expect(document.activeElement).toBe(input);
    expect(document.querySelector("[data-margin]")).toBeNull();
    fireEvent.blur(input, { relatedTarget: screen.getByRole("button", { name: "Cancel" }) });
    expect(screen.getByRole("textbox")).toBe(input);
    fireEvent.blur(input, { relatedTarget: null });
    expect(screen.queryByRole("textbox")).toBeNull();
    expect(document.querySelector("[data-margin=left]")).toBeTruthy();
    expect(predict).not.toHaveBeenCalled();
  });

  it("shows words immediately, then real candidates and the completed live sentence", async () => {
    predict.mockResolvedValue(example);
    render(<WordPrediction />);
    submit(" product ");
    expect(line()).toContain("product discovery");
    expect(screen.getByText("Sample")).toBeTruthy();
    expect(predict).toHaveBeenCalledWith("product", expect.any(AbortSignal));
    await act(async () => {});
    expect(screen.getByText("Live")).toBeTruthy();
    expect(screen.getByText("0.71")).toBeTruthy();
    expect(screen.getByText("strategy")).toBeTruthy();
    act(() => vi.advanceTimersByTime(145));
    expect(screen.getByText("—")).toBeTruthy();
    act(() => vi.advanceTimersByTime(145));
    expect(line()).toBe("product discovery matters.");
    act(() => vi.advanceTimersByTime(6500));
    expect(screen.queryByText("Live")).toBeNull();
  });

  it("restarts a saved preview when the same word is submitted twice", () => {
    predict.mockImplementation(() => new Promise(() => {}));
    render(<WordPrediction />);
    submit("product");
    const initial = line();
    act(() => vi.advanceTimersByTime(80));
    expect(line()).not.toBe(initial);
    submit("product");
    expect(line()).toBe(initial);
  });

  it("keeps reduced motion still and ignores stale replies after a new submission", async () => {
    let finish!: (result: PredictResponse) => void;
    predict.mockImplementationOnce(() => new Promise(resolve => { finish = resolve; }));
    predict.mockResolvedValueOnce(example);
    render(<MotionContext.Provider value={{ reduced: true, hidden: false }}><WordPrediction /></MotionContext.Provider>);
    const first = line();
    act(() => vi.advanceTimersByTime(60000));
    expect(line()).toEqual(first);
    submit("Dor");
    submit("product");
    expect(predict.mock.calls[0][1]?.aborted).toBe(true);
    await act(async () => finish({ ...example, prompt: "Dor" }));
    expect(line()).toBe("product discovery matters.");
  });

  it.each([[new Error(), "Offline"], [new PredictionLimitError(), "Limit"]] as const)(
    "keeps a saved sample available after a failed request", async (error, label) => {
      predict.mockRejectedValueOnce(error);
      render(<WordPrediction />);
      submit("Dor");
      await act(async () => {});
      expect(screen.getByText(label + " · sample")).toBeTruthy();
      expect(line()).toContain("Dor");
    },
  );
});

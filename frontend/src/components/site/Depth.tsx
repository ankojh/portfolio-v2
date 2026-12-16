import { useEffect } from "react";

/*
 * Depth: a light 3D layer over the Night gallery.
 *
 * One loop works out where each lit piece sits against the viewport and the pointer, and
 * writes that as CSS variables; depth.css decides what to do with them. Scroll curves the
 * wall (pieces near the top and bottom edges sit back and lean, the one you're looking at
 * comes forward and flat); the pointer turns every piece slightly toward it.
 *
 * Nothing here changes layout, the loop only runs while something is moving, and with
 * reduced motion the page is flat.
 *
 * On each piece:  --e  (-1…1, its centre against the viewport's, with a flat zone in the
 *                       middle; + below), --ea (|e|), --dx / --dy (pointer relative to it),
 *                 --col (0…1, how far across the page it hangs; staggers the edge light)
 * On the root:    --mx / --my (pointer across the viewport)
 */
const TRACKED = ".night-lit";
const EASE = 0.08;

type Piece = { el: HTMLElement; top: number; left: number; w: number; h: number; last: string };

const clamp = (value: number) => Math.max(-1, Math.min(1, value));
const smooth = (edge0: number, edge1: number, x: number) => {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
};

/** Layout position, ignoring transforms, so a tilted piece never feeds back into its own tilt. */
function measure(el: HTMLElement, pageWidth: number): Piece {
  let top = 0;
  let left = 0;
  for (let node: HTMLElement | null = el; node; node = node.offsetParent as HTMLElement | null) {
    top += node.offsetTop;
    left += node.offsetLeft;
  }
  el.style.setProperty("--col", Math.max(0, Math.min(1, left / pageWidth)).toFixed(3));
  return { el, top, left, w: el.offsetWidth, h: el.offsetHeight, last: "" };
}

function useDepth() {
  useEffect(() => {
    const root = document.documentElement;
    const media = (query: string) => (typeof window.matchMedia === "function" ? window.matchMedia(query) : null);
    const reduce = media("(prefers-reduced-motion: reduce)");
    // Without a mouse there is no "where you're looking", and swipe rows scroll sideways,
    // so on touch screens pieces answer to scroll alone.
    const finePointer = media("(hover: hover) and (pointer: fine)")?.matches ?? false;
    root.dataset.depth = "on";

    let pieces: Piece[] = [];
    let stale = true;
    let frame = 0;
    const eye = { x: innerWidth / 2, y: innerHeight / 2, tx: innerWidth / 2, ty: innerHeight / 2 };

    const tick = () => {
      frame = 0;
      if (reduce?.matches) return;
      const vw = innerWidth;
      const vh = innerHeight;
      if (stale) {
        const pageWidth = document.documentElement.clientWidth || vw;
        pieces = [...document.querySelectorAll<HTMLElement>(TRACKED)].map((el) => measure(el, pageWidth));
        stale = false;
      }
      const sy = scrollY;
      const sx = scrollX;

      eye.x += (eye.tx - eye.x) * EASE;
      eye.y += (eye.ty - eye.y) * EASE;
      const mx = clamp((eye.x / vw) * 2 - 1);
      const my = clamp((eye.y / vh) * 2 - 1);
      root.style.setProperty("--mx", mx.toFixed(3));
      root.style.setProperty("--my", my.toFixed(3));

      for (const piece of pieces) {
        const cy = piece.top + piece.h / 2 - sy;
        if (cy < -vh || cy > vh * 2) continue;
        const cx = piece.left + piece.w / 2 - sx;
        const p = clamp((cy - vh / 2) / (vh / 2 + piece.h / 2));
        const e = Math.sign(p) * smooth(0.15, 1, Math.abs(p));
        const dx = finePointer ? clamp((eye.x - cx) / (vw * 0.6)) : 0;
        const dy = clamp((eye.y - cy) / (vh * 0.6));
        const next = `${e.toFixed(3)}|${Math.abs(e).toFixed(3)}|${dx.toFixed(3)}|${dy.toFixed(3)}`;
        if (next === piece.last) continue;
        piece.last = next;
        const [a, b, c, d] = next.split("|");
        piece.el.style.setProperty("--e", a);
        piece.el.style.setProperty("--ea", b);
        piece.el.style.setProperty("--dx", c);
        piece.el.style.setProperty("--dy", d);
      }

      if (Math.abs(eye.tx - eye.x) > 0.5 || Math.abs(eye.ty - eye.y) > 0.5) schedule();
    };
    const schedule = () => { if (!frame && !document.hidden) frame = requestAnimationFrame(tick); };
    const relayout = () => { stale = true; schedule(); };
    const onPointer = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      eye.tx = event.clientX;
      eye.ty = event.clientY;
      schedule();
    };
    // When the mouse leaves the window, everything turns back to face the middle.
    const onLeave = () => { eye.tx = innerWidth / 2; eye.ty = innerHeight / 2; schedule(); };

    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", relayout);
    addEventListener("pointermove", onPointer, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.addEventListener("visibilitychange", schedule);
    reduce?.addEventListener("change", schedule);
    // The router swaps <main>, and fonts and images settle late: re-measure then.
    const mutations = new MutationObserver(relayout);
    mutations.observe(document.getElementById("main")?.parentElement ?? document.body, { childList: true });
    const sizes = typeof ResizeObserver === "function" ? new ResizeObserver(relayout) : null;
    sizes?.observe(document.body);
    schedule();

    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", schedule);
      removeEventListener("resize", relayout);
      removeEventListener("pointermove", onPointer);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("visibilitychange", schedule);
      reduce?.removeEventListener("change", schedule);
      mutations.disconnect();
      sizes?.disconnect();
      delete root.dataset.depth;
    };
  }, []);
}

export function Depth() {
  useDepth();
  return null;
}

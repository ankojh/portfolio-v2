import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";

/*
 * The contract between a scene and the controls inside it. Scenes animate on a loop, so
 * a person's choice has to be protected from the animation: taking a scene over stops it
 * moving, and it stays as they left it.
 */
export type SceneControl = { playing: boolean; takeOver: () => void };

/** Outside a scene — a visual rendered on its own — interaction is simply local. */
export const SceneContext = createContext<SceneControl>({ playing: false, takeOver: () => {} });

export function useSceneControl() {
  return useContext(SceneContext);
}

/**
 * One piece of scene state a visitor can change by hand. The first choice stops this
 * scene's animation, so nothing afterwards moves the illustration out from under them.
 */
export function useSceneChoice<T>(initial: T) {
  const { takeOver } = useSceneControl();
  const [value, setValue] = useState(initial);
  const [touched, setTouched] = useState(false);
  const choose = useCallback((next: T) => {
    takeOver();
    setTouched(true);
    setValue(next);
  }, [takeOver]);
  return { value, touched, choose };
}

type Motion = { reduced: boolean; hidden: boolean };
export const MotionContext = createContext<Motion>({ reduced: false, hidden: false });

/** Animate only when at least half the scene is visible. */
const VISIBLE_RATIO = 0.5;

export function useSceneMotion() {
  const motion = useContext(MotionContext);
  const element = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!element.current) return;
    if (!("IntersectionObserver" in window)) { setVisible(true); return; }
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.intersectionRatio >= VISIBLE_RATIO),
      { threshold: [0, VISIBLE_RATIO, 1] },
    );
    observer.observe(element.current);
    return () => observer.disconnect();
  }, []);
  return { element, alive: visible && !motion.reduced && !motion.hidden, reduced: motion.reduced };
}

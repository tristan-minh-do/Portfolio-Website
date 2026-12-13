"use client";

import { useInView } from "motion/react";
import { useRef } from "react";
import { useSafeReducedMotion } from "./use-safe-reduced-motion";

/**
 * Plays a faux UI once, when enough of it is on screen. With reduced motion
 * it reports `played` at once, so the scene renders its final state.
 */
export function usePlayOnce<T extends Element>(amount = 0.5) {
  const ref = useRef<T>(null);
  const inView = useInView(ref, { once: true, amount });
  const reduce = useSafeReducedMotion();
  return { ref, play: reduce || inView, reduce };
}

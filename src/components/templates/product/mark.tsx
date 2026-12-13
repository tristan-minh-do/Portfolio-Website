"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/src/lib/utils";

/** Mark: a marquee (rounded square) around a selected object. 24×24 viewBox. */
const MARK_PATH = "M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2Z";
/** MARK_PATH inset by 1 unit: the centreline of a 2-unit stroke just inside the mark. */
const MARK_INNER_PATH = "M7.5 3h9A4.5 4.5 0 0 1 21 7.5v9a4.5 4.5 0 0 1-4.5 4.5h-9A4.5 4.5 0 0 1 3 16.5v-9A4.5 4.5 0 0 1 7.5 3Z";
/*
 * MARK_INNER_PATH is a square, so it splits into four equal quarters (side + corner),
 * each 0.25 of its length. It starts where the top side starts, so the first corner's
 * centre sits at 0.195 (9 units of side + half of a 7.07-unit arc, over 64.27).
 * A repeating dash of 0.13 with 0.12 gaps, centred there, draws all four corners.
 */
const CORNER_CENTER = 0.195;
const CORNER_LENGTH = 0.13;

/**
 * Rest: four corner brackets, like the handles of a marquee selection. Hover:
 * each bracket grows both ways until they meet and close the outline.
 */
export function MarqueeMark({ className, hovered }: { className?: string; hovered: boolean }) {
  const reduce = useReducedMotion();
  const rest = { pathLength: CORNER_LENGTH, pathSpacing: 0.25 - CORNER_LENGTH, pathOffset: CORNER_CENTER - CORNER_LENGTH / 2 };
  const full = { pathLength: 0.25, pathSpacing: 0, pathOffset: CORNER_CENTER - 0.125 };
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={cn("size-5 shrink-0 text-(--brand)", className)}>
      <path fill="currentColor" d={MARK_PATH} opacity=".28" />
      <motion.path
        d={MARK_INNER_PATH}
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        initial={rest}
        animate={hovered ? full : rest}
        transition={reduce ? { duration: 0 } : { type: "spring", bounce: 0, duration: 0.5 }}
      />
      <rect x="9" y="9" width="6" height="6" rx="1.5" fill="currentColor" />
    </svg>
  );
}

import { cn } from "@/src/lib/utils";

/**
 * Notus canvas, scoped to a section. The gray scale, divide lines, dot grid,
 * and --line live on this element so a page theme that also uses --line
 * (the product hero and features) keeps its own values outside the wrapper.
 */
export const notusTheme = cn(
  "bg-background text-neutral-900 dark:text-neutral-100",
  "[--color-gray-100:#f9f9f9] [--color-gray-200:#f5f5f5] [--color-gray-300:#eaedf1] [--color-gray-400:#d7d7d7] [--color-gray-500:#c0c0c0] [--color-gray-600:#8b8b8b]",
  "[--divide:var(--color-gray-300)] [--dots:var(--color-gray-300)] [--canvas:var(--color-neutral-400)] [--canvas-fill:var(--color-neutral-300)] [--line:var(--color-neutral-200)]",
  "dark:[--divide:var(--color-neutral-800)] dark:[--dots:var(--color-neutral-800)] dark:[--canvas:var(--color-neutral-200)] dark:[--canvas-fill:var(--color-neutral-800)] dark:[--line:var(--color-neutral-700)]",
  "[--pattern-fg:var(--color-charcoal-900)]/10 dark:[--pattern-fg:var(--color-neutral-100)]/30",
);

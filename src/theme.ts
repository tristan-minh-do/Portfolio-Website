import type { CSSProperties } from "react";
import { cn } from "@/src/lib/utils";

/**
 * Master palettes, font stacks, and CSS-variable themes.
 *
 *   src/theme.ts
 *     ├─ kits/agency/theme.ts          → agencyTheme as THEME
 *     ├─ kits/ai-visibility/ui.tsx     → cited*
 *     ├─ kits/product/ui.tsx           → product*
 *     ├─ kits/inference/ui.tsx         → inference*
 *     ├─ kits/notus/primitives.tsx     → notusTheme
 *     └─ kits/meeting-notes/ui.tsx     → parley*
 *
 * Pages that need theme classes on the server import from here, not from
 * "use client" kit files.
 */

/* -------------------------------------------------------------------------- */
/* Agency — site chrome (layout.tsx on <html>)                                  */
/* -------------------------------------------------------------------------- */

export const agencyTheme = [
  "[--background:#f7f7f7] [--foreground:#000000] [--natural-black:#000000] [--natural-white:#ffffff]",
  "[--muted:#8b8b8b] [--secondary:#f7f7f7] [--heading:#343434] [--charcoal:#1e1d19] [--offwhite:#f0efec]",
  "dark:[--background:#0a0a0a] dark:[--foreground:#ededed] dark:[--natural-black:#ededed] dark:[--natural-white:#1a1a1a]",
  "dark:[--muted:#9a9a9a] dark:[--secondary:#131313] dark:[--heading:#ededed] dark:[--charcoal:#0a0a0a] dark:[--offwhite:#161616]",
].join(" ");

/* -------------------------------------------------------------------------- */
/* Cited — ai-visibility kit                                                    */
/* -------------------------------------------------------------------------- */

export const citedFontSans =
  'var(--font-inter), ui-sans-serif, system-ui, sans-serif';

export const citedTokens = { fontFamily: citedFontSans } as CSSProperties;

export const citedTheme = [
  "[--paper:#ffffff] [--card:#ffffff] [--panel:#f4f4f4] [--ink:#111111] [--body:#3a3a3a] [--muted:#6b6b6b]",
  "[--line:#e5e5e5] [--bar:#ececec] [--on-ink:#ffffff]",
  "dark:[--paper:#0a0a0a] dark:[--card:#1a1a1a] dark:[--panel:#131313] dark:[--ink:#ededed] dark:[--body:#c9c9c9]",
  "dark:[--muted:#9a9a9a] dark:[--line:rgb(255_255_255/0.09)] dark:[--bar:#2a2a2a] dark:[--on-ink:#0a0a0a]",
].join(" ");

export const citedEaseOut = [0.23, 1, 0.32, 1] as const;

export const citedFocus =
  "outline-none focus-visible:ring-2 focus-visible:ring-(--ink) focus-visible:ring-offset-2 focus-visible:ring-offset-(--paper)";

export const citedFontsHref = "";

/* -------------------------------------------------------------------------- */
/* Product — Marquee / product kit                                              */
/* -------------------------------------------------------------------------- */

export const productFontSans =
  "var(--font-inter), ui-sans-serif, system-ui, sans-serif";
export const productFontSerif = '"Source Serif 4", Georgia, serif';
export const productFontMono =
  "var(--font-geist-mono), ui-monospace, SFMono-Regular, Menlo, monospace";

export const productTokens = {
  "--brand": "#1a5cff",
  "--serif": productFontSerif,
  "--mono": productFontMono,
  fontFamily: productFontSans,
  fontFeatureSettings: '"cv01"',
} as CSSProperties;

export const productSurfaceTheme = cn(
  "[--page:var(--background)] [--surface-2:var(--surface-muted)] [--surface-3:var(--surface-elevated)] [--brand-ink:var(--primary)]",
);

export const productTheme = cn(
  productSurfaceTheme,
  "[--ink:var(--foreground)]",
);

export const productMono = "[font-family:var(--mono)]";
export const productSerif = "[font-family:var(--serif)] font-normal tracking-[-0.02em]";
export const productEase = [0.22, 1, 0.36, 1] as const;

export const productFontsHref =
  "https://fonts.googleapis.com/css2?family=Source+Serif+4:opsz,wght@8..60,400&display=swap";

/* -------------------------------------------------------------------------- */
/* Inference — Kestrel kit                                                      */
/* -------------------------------------------------------------------------- */

export const inferenceFontSans =
  "var(--font-inter), ui-sans-serif, system-ui, sans-serif";

export const inferenceFontMono =
  "var(--font-geist-mono), ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";

export const inferenceMono = { fontFamily: inferenceFontMono } satisfies CSSProperties;

export const inferenceTokens = {
  "--ink": "#0a0a0a",
  "--ink-2": "#171717",
  "--dusk": "#171717",
  "--sand": "#c8b8a8",
  "--rust": "#6e4a3a",
  "--paper": "#f2efe9",
  "--canvas": "#f7f6f3",
  "--brand": "#0099ff",
  fontFamily: inferenceFontSans,
} as CSSProperties;

export const inferenceEase = [0.22, 1, 0.36, 1] as const;

/* -------------------------------------------------------------------------- */
/* Notus                                                                        */
/* -------------------------------------------------------------------------- */

export const notusTheme = cn(
  "bg-background text-neutral-900 dark:text-neutral-100",
  "[--color-gray-100:#f9f9f9] [--color-gray-200:#f5f5f5] [--color-gray-300:#eaedf1] [--color-gray-400:#d7d7d7] [--color-gray-500:#c0c0c0] [--color-gray-600:#8b8b8b]",
  "[--divide:var(--color-gray-300)] [--dots:var(--color-gray-300)] [--canvas:var(--color-neutral-400)] [--canvas-fill:var(--color-neutral-300)] [--line:var(--color-neutral-200)]",
  "dark:[--divide:var(--color-neutral-800)] dark:[--dots:var(--color-neutral-800)] dark:[--canvas:var(--color-neutral-200)] dark:[--canvas-fill:var(--color-neutral-800)] dark:[--line:var(--color-neutral-700)]",
  "[--pattern-fg:var(--color-charcoal-900)]/10 dark:[--pattern-fg:var(--color-neutral-100)]/30",
);

/* -------------------------------------------------------------------------- */
/* Parley — meeting-notes kit                                                   */
/* -------------------------------------------------------------------------- */

export const parleyTheme = cn(
  "[--m-paper:#ffffff] [--m-panel:#f4f4f4] [--m-card:#ffffff] [--m-chip:#ebebeb] [--m-chip-hover:#e2e2e2]",
  "[--m-ink:#171717] [--m-muted:#646464] [--m-accent:#d9531f] [--m-glow:#f7e7de]",
  "[--m-line:oklch(0_0_0/0.08)] [--m-line-strong:oklch(0_0_0/0.16)]",
  "[--m-win:#ffffff] [--m-win-side:#fafafa] [--m-win-line:oklch(0_0_0/0.08)] [--m-footer:#111111]",
  "dark:[--m-paper:#0a0a0a] dark:[--m-panel:#171717] dark:[--m-card:#232323] dark:[--m-chip:#262626] dark:[--m-chip-hover:#303030]",
  "dark:[--m-ink:#ededed] dark:[--m-muted:#a1a1a1] dark:[--m-accent:#f0703d] dark:[--m-glow:#2b1d16]",
  "dark:[--m-line:oklch(1_0_0/0.08)] dark:[--m-line-strong:oklch(1_0_0/0.16)]",
  "dark:[--m-win:#161616] dark:[--m-win-side:#111111] dark:[--m-win-line:oklch(1_0_0/0.08)] dark:[--m-footer:#1a1a1a]",
);

export const parleyEaseOut = [0.23, 1, 0.32, 1] as const;

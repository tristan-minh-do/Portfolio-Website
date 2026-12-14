# Learning Log

Significant engineering decisions for a developing frontend engineer. Updated as real changes land — no fabricated wins.

---

## L0 — Isolated refactor branch before any edits

**Problem:** Refactoring on `master` with a finished frontend risks mixing cleanup with irreversible mistakes.

**Why it matters:** You need a known-good SHA to restore files without `reset --hard`.

**What changed:** Work proceeds on `portfolio-refactor` starting at `5a8aba2` (same tip as `master` at kickoff).

**Why this approach:** Branch + restore-from-SHA is safer than stash-only or rewriting history.

**Files:** Git branch metadata; documented in `PROGRESS.md`.

**Reproduce:** `git branch portfolio-refactor 5a8aba2 && git switch portfolio-refactor`

**Interview angle:** Explain recovery strategies that preserve teammate/unrelated work.

**Trade-offs:** Local-only until user approves push; diverges from `master` until merge.

---

## L1 — Dual theme sources (CSS vars + `theme.ts`)

**Problem:** Kit pages need theme classes on the server, but some kit UI is client-only.

**Why it matters:** Importing a `"use client"` theme module into `layout.tsx` would force the root into a client boundary.

**What exists:** `globals.css` owns CSS variables; `src/theme.ts` exports class-string kits for server-safe composition.

**Why keep both (for now):** Matches Next App Router boundaries; drift risk is managed by audit, not by deleting one side blindly.

**Interview angle:** Server/client component boundaries and why “just one theme file” can break SSR.

**Trade-offs:** Possible token duplication — Phase 7 will reconcile only with proven equivalence.

---

## L2 — Missing React type imports broke `next build`

**Problem:** `CSSProperties` and `ReactNode` were used without importing the types; `tsc` / `next build` failed while the app might still feel fine under `next dev` in some setups.

**Why it matters:** Production builds run the full TypeScript check; untyped global React namespace is not assumed under `jsx: react-jsx`.

**What changed:** `import React, { type CSSProperties, type ReactNode } from "react"` in the CTA section file.

**Why this approach:** Type-only import — zero runtime/UI change; restores the build gate before larger refactors.

**Files:** `src/components/sections/cta/cta-with-right-gradient-and-animation.tsx`

**Reproduce:** Remove the type imports and run `npx tsc --noEmit`.

**Interview angle:** Difference between value imports, type-only imports, and the classic `React.` namespace under modern JSX transform.

**Trade-offs:** None material.

---

## L13 — Shared primitives must not live under a feature kit

**Problem:** `PageHeader` lived in `features/agency/ui` but was imported by `ui/feedback` and `sections` — inverted dependency (`ui → features`).

**Why it matters:** Feature kits can depend on `ui`; `ui` depending on kits creates cycles and unclear ownership.

**What changed:** Moved to `ui/primitives/page-header.tsx`; agency barrel re-exports for kit convenience; direct consumers import the primitive.

**Files:** `ui/primitives/page-header.tsx`, `agency/ui/index.ts`, not-found, carousel, meeting-notes hero.

---

## L12 — Random Motion timings break visual baselines

**Problem:** VibeData `SkeletonTwo` used `Math.random()` for enter duration/delay, and `SkeletonFour` autoplayed tabs even under reduced motion.

**Why it matters:** Full-page screenshots scroll the page, fire `whileInView`, and paint non-deterministic mid-body frames — spot-check “structure” failed even when layout was fine.

**What changed:** Deterministic stagger + `useReducedMotion` (skip blur enter / pause autoplay). Normal-motion users still get staggered reveals; tests with `prefers-reduced-motion` settle immediately.

**Files:** `agenforce/.../skeletons/second.tsx`, `four.tsx`

---

## L11 — Spot visual compare without burning the originals

**Problem:** Acceptance needs baseline review, but auto-updating screenshots would hide regressions.

**Why it matters:** Originals must stay the frozen source of truth; tooling should write side-by-side current/diff artifacts + a JSON report.

**What changed:** `npm run test:visual-spot` captures a small route set, crops to overlapping height when pages drift, runs pixelmatch, writes `baselines/spot-check/report.json`. PNGs are gitignored; originals untouched.

**Interview angle:** Separate “detect drift” from “accept new truth”; never let CI overwrite golden images by default.

---

## L10 — One Cal.com link constant

**Problem:** Agency chat button hardcoded the same Cal link string already stored in `lib/links.ts`, while `LOGIN_LINK` was unused.

**Why it matters:** Drift risk when booking links change; dead exports clutter `lib/`.

**What changed:** Button uses `CONSTANTS.CALCOM_LINK`; removed unused `LOGIN_LINK`; `as const` on the object.

**Files:** `src/lib/links.ts`, `src/components/features/agency/ui/button.tsx`

---

## L9 — Motion SSR `initial` left the navbar off-screen

**Problem:** `motion.nav` with `initial={{ y: -80 }}` stamped `translateY(-80px)` into SSR HTML and never settled to `animate={{ y: 0 }}`, so the fixed primary nav stayed above the viewport. Mobile menu clicks also failed when hydration broke around that shell.

**Why it matters:** Chrome was unreachable to pointer and keyboard users; Playwright reported the Open menu control outside the viewport.

**What changed:** Render a plain `<nav>` until mount, then upgrade to `motion.nav` for the entrance. Skip the slide when `useReducedMotion() !== false`. Added `tests/e2e/nav-a11y.spec.ts`.

**Files:** `src/components/layout/navbar/navbars.tsx`, `tests/e2e/nav-a11y.spec.ts`

**Interview angle:** SSR + animation libraries: never ship an unfinished enter transform as the only painted state.

---

## L8 — Same hex ≠ always safe token swap

**Problem:** Many kit surfaces use `bg-[#0a0a0a]`, which equals `--background-dark`.

**Why it matters:** Light `--charcoal` is `#1e1d19`, not `#0a0a0a`. Blind “normalize to charcoal” would change light mode. Inference nested panels also couple hex to local shadow recipes.

**What changed:** Only proven page-level cases (Blender) swapped to `bg-background-dark`. Inference kit hexes documented and left alone.

**Interview angle:** Token migration needs theme-aware equivalence, not string equality alone.

---

## L7 — Hooks belong in `src/hooks`, not `lib/`

**Problem:** `useCalEmbed` and `useTypewriter` lived under `src/lib/` next to pure utilities.

**Why it matters:** `lib/` should stay free of React hook lifecycle; clearer boundaries reduce accidental server imports.

**What changed:** Moved to `src/hooks/use-cal-embed.ts` and `src/hooks/use-typewriter.ts`; updated two importers.

**Interview angle:** Colocate feature-only hooks with features; put shared hooks in `hooks/`; keep `lib/` for framework-agnostic helpers.

---

## L6 — Skip link without visual redesign

**Problem:** Keyboard users had no reliable way to jump past chrome to page content.

**Why it matters:** Landmark + skip link is standard a11y; visible only on focus so the design stays unchanged.

**What changed:** Root layout gained a `sr-only` / `focus:not-sr-only` “Skip to content” link targeting `#top`. Home `main` now has `id="top"` like other shells.

**Files:** `src/app/layout.tsx`, `src/components/features/agency/pages/home-page.tsx`

---

## L5 — Route-level `getSEO` metadata

**Problem:** Only the home route exported Next.js `metadata`; other pages relied on the generic root layout title.

**Why it matters:** Consistent titles/canonicals/OG tags without touching visible UI.

**What changed:** Every `src/app/**/page.tsx` now exports `metadata = getSEO({ title, path, … })`. Auth and miscellaneous use `noIndex: true`.

**Files:** All App Router `page.tsx` files under `src/app/`; helper in `src/lib/seo.ts`.

**Interview angle:** Server-only metadata exports vs client page components in the App Router.

---

## L4 — Semantic `<main>` without redesign

**Problem:** Home page used a generic `<div>` wrapper with no landmark.

**Why it matters:** Screen readers and skip navigation rely on landmarks; this is a non-visual a11y win.

**What changed:** Outer wrapper on `HomePage` is now `<main>` with identical children/classes.

**Files:** `src/components/features/agency/pages/home-page.tsx`

**Trade-offs:** Navbar remains inside `<main>` for now to avoid layout churn; can be lifted later if nav positioning stays equivalent.

---

## L3 — High `"use client"` density is not automatically wrong

**Problem:** ~207 client components looks “unoptimized.”

**Why it matters:** Blind conversion to server components breaks Motion, browser APIs, and Aceternity contracts.

**Approach:** Measure and convert only leaves that are truly static; keep interactive effects client.

**Trade-offs:** Larger JS until proven safe splits exist.

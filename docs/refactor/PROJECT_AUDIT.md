# Project Audit

**Audit start:** 2026-05-14 (local session)  
**Branch / commit:** `portfolio-refactor` @ `5a8aba2`  
**Rule:** Distinguish **confirmed** vs **suspected**. Do not delete during audit.

## 1. Stack (confirmed)

| Concern | Evidence |
|---------|----------|
| Next.js App Router | `src/app/**`, `next` `^16.5.0` |
| React 19 | `react` / `react-dom` `19.2.7` |
| Tailwind v4 | `@import "tailwindcss"`, `@tailwindcss/postcss` |
| Design tokens | `src/app/globals.css` `:root` / `.dark` + typography utilities |
| Kit themes | `src/theme.ts` (agency, cited, product, inference, notus, parley) |
| Motion | `motion` package (Framer Motion successor) |
| Class merge | Single `cn` in `src/lib/utils.ts` (`clsx` + `extendTailwindMerge`) |
| Content | `src/content/blog`, fumadocs (`fumadocs-mdx`, `.source/`) |
| DB / Neon | `@neondatabase/serverless`, `@neon/*`, `neon.ts` — backend later; frontend-first now |
| Icons | `@tabler/icons-react`, `lucide-react`, `react-icons` (overlap — suspected consolidation) |

## 2. Entry points & composition (confirmed)

- Root layout: `src/app/layout.tsx` — fonts (Inter, Geist Mono, DM Mono), `ThemeProvider`, `PageLoaderProvider`, `agencyTheme` on `<html>`.
- Home: `src/app/page.tsx` → `HomePage` from agency feature.
- Routes are thin wrappers; page UI lives under `src/components/features/*` and `src/components/sections/*`.

## 3. Directory map (confirmed)

```
src/
  app/                 # routes, layout, loading, not-found, globals.css
  components/
    charts/            # recharts wrappers
    features/          # product kits: agency, agenforce, ai-visibility, documents,
                       # inference, meeting-notes, notus, product
    layout/            # footer, navbar, sidebar
    sections/          # content, cta, demos, features, forms, hero
    ui/                # animation, data-display, effects, feedback, hooks, primitives
  content/             # MDX / blog
  lib/                 # utils (cn), shared helpers
theme.ts               # at src/theme.ts (import path @/src/theme)
```

## 4. Public routes (confirmed)

See `PROGRESS.md`. Heavy routes use dedicated `loading.tsx` + `RouteReady` / page loader pattern.

## 5. Confirmed problems

| ID | Problem | Evidence |
|----|---------|----------|
| C1 | Pre-existing TS errors (fixed) | Missing `CSSProperties` / `ReactNode` imports — fixed with type-only imports; build now green |
| C2 | No automated tests | No Playwright / Vitest / Jest config or `tests/` |
| C3 | No `typecheck` script | Only `dev` / `build` / `start` / `lint` |
| C4 | Multiple footers | `layout/footer.tsx`, `inference/pages/footer.tsx`, `meeting-notes/landing/pages/footer.tsx` |
| C5 | High client surface | ~207 `"use client"` files of ~246 TSX |
| C6 | README is stock create-next-app | Does not describe portfolio architecture |
| C7 | Dual theme sources | CSS vars in `globals.css` **and** class-string kits in `theme.ts` — intentional layering, but easy to drift |

## 6. Suspected problems (verify before acting)

| ID | Suspicion | Notes |
|----|-----------|-------|
| S1 | Duplicate / unused Aceternity demos | Large `sections/` + feature kits may retain unused exports |
| S2 | Unused npm deps | e.g. package `cn` alongside local `cn()`; multiple icon packs |
| S3 | Orphaned `GradientGrid` | Replaced on home hero by ripple; still exported |
| S4 | Oversized section files | e.g. multi-level features, sticky scroll — split only if clarity improves |
| S5 | Hardcoded colors matching tokens | Replace only when equivalence proven |
| S6 | Inconsistent import style | Mix of `@/src/...` absolute vs relative colocated |
| S7 | Feature naming from templates | `agenforce`, `notus`, `parley` — keep names if routes/content still use them |
| S8 | Public `.tsx` under `public/` | Unusual; confirm whether intentional |

## 7. Explicit non-problems / respect decisions

- `globals.css` documents intentional exceptions (page-header sizes, rounded-full nav/pills, Source Serif mock UI, inference brand, glow treatments).
- Typography utilities (`type-h1`, `type-h2`, `type-p`, `type-card`, …) are the preferred type system — do not invent a parallel one.
- Aceternity effects under `ui/effects/` are first-class; do not replace with generic alternatives.
- Visual identity is source of truth over “cleaner” structure when they conflict.

## 8. Dependency map (summary)

```
app/page* → features/*/pages | sections/*
layout → ThemeProvider → PageLoaderProvider → children
layout chrome → components/layout/navbar | footer
features/* → ui/primitives, ui/effects, ui/animation, theme kits
sections/* → ui/*, layout pieces, feature UI
```

Detailed importer graphs will be updated as files move (`FILE_MOVES.md`).

## 9. Audit status

- [x] Stack / tooling
- [x] Routes listed
- [x] High-level tree
- [x] Baseline `tsc` sample
- [x] Full lint baseline recorded (0 errors / 3 warnings — see TESTING.md)
- [x] Full `next build` baseline recorded (fail→pass after C1 fix)
- [x] Largest TSX hotspots listed (below)
- [ ] Per-route dependency lists
- [ ] Dead-export scan (Knip or equivalent)
- [ ] Asset reference audit
- [ ] A11y / console baseline (browser)

## 10. Largest components (size hotspots)

| ~KB | Path |
|-----|------|
| 44 | `sections/features/multi-level-features-with-illustrations.tsx` |
| 41 | `features/inference/pages/workflows.tsx` |
| 40 | `sections/features/feature-vertical.tsx` |
| 37 | `features/documents/pages/project.tsx` |
| 35 | `features/agenforce/icons/brand.tsx` |
| 33 | `features/notus/icons/general.tsx` |
| 33 | `features/inference/pages/developers.tsx` |

Do **not** split solely for line count — only when responsibility is unclear.

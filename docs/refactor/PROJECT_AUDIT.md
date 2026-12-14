# Project Audit

**Audit start:** 2026-12-14  
**Branch / commit:** `portfolio-refactor` (start `5a8aba2`; tip see `PROGRESS.md`)  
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
| Icons | `@tabler/icons-react`, `lucide-react`, `react-icons` (overlap — consolidation parked) |
| Quality gates | `typecheck`, `lint`, `test:e2e`, `test:baselines`, `test:perf`, `knip` |

## 2. Entry points & composition (confirmed)

- Root layout: `src/app/layout.tsx` — fonts (Inter, Geist Mono, DM Mono), `ThemeProvider`, `PageLoaderProvider`, `agencyTheme` on `<html>`, skip link → `#top`.
- Home: `src/app/page.tsx` → `HomePage` from agency feature.
- Routes are thin wrappers; page UI lives under `src/components/features/*` and `src/components/sections/*`.

## 3. Directory map (confirmed)

```
src/
  app/                 # routes, layout, loading, not-found, globals.css
  components/
    charts/            # recharts wrappers (ai-visibility)
    features/          # product kits: agency, agenforce, ai-visibility, documents,
                       # inference, meeting-notes, notus, product
    layout/            # footer, navbar, sidebar
    sections/          # content, cta, demos, features, forms, hero
    ui/                # animation, data-display, effects, feedback, primitives
  hooks/               # shared React hooks
  lib/                 # cn, seo, links, db/source — not hooks
  content/             # MDX / blog
theme.ts               # at src/theme.ts (import path @/src/theme)
```

## 4. Public routes (confirmed)

18 smoke routes in `tests/e2e/routes.ts` (+ intentional 404). Heavy routes use dedicated `loading.tsx` + `RouteReady` / page loader pattern.

## 5. Confirmed problems — status

| ID | Problem | Status |
|----|---------|--------|
| C1 | Pre-existing TS errors | **Fixed** — type-only imports; build green |
| C2 | No automated tests | **Fixed** — Playwright smoke + nav a11y + baselines |
| C3 | No `typecheck` script | **Fixed** — `npm run typecheck` |
| C4 | Multiple footers | **Documented intentional** — kit product footers ≠ site footer |
| C5 | High client surface | **Accepted for now** — ~200 client files; no mass conversion |
| C6 | Stock README | **Fixed** — architecture-oriented README |
| C7 | Dual theme sources | **Documented** — CSS vars + `theme.ts` server-safe kits |

## 6. Suspected problems (verify before acting)

| ID | Suspicion | Notes |
|----|-----------|-------|
| S1 | Duplicate Aceternity demos | Dual compare-sliders / meeting-notes page vs landing — intentional |
| S2 | Unused npm deps | Waves removed; Knip clean of unused files |
| S3 | Orphaned `GradientGrid` | **Removed** |
| S4 | Oversized section files | Split only if clarity improves (see size table) |
| S5 | Hardcoded colors matching tokens | Blender done; inference kit hexes parked (see DESIGN_SYSTEM) |
| S6 | Inconsistent import style | Prefer `@/src/...` cross-boundary; relative colocated OK |
| S7 | Feature naming from templates | Keep `agenforce`, `notus`, `parley` |
| S8 | Public `.tsx` under `public/` | **Removed** unused misplaced TSX |

## 7. Explicit non-problems / respect decisions

- `globals.css` documents intentional exceptions (page-header sizes, rounded-full nav/pills, Source Serif mock UI, inference brand, glow treatments).
- Typography utilities (`type-h1`, `type-h2`, `type-p`, `type-card`, …) are the preferred type system — do not invent a parallel one.
- Aceternity effects under `ui/effects/` are first-class; do not replace with generic alternatives.
- Visual identity is source of truth over “cleaner” structure when they conflict.
- No `any` / `@ts-ignore` / blanket `eslint-disable` found in `src/` (Phase 8 scan).

## 8. Dependency map (summary)

```
app/page* → features/*/pages | sections/*
layout → ThemeProvider → PageLoaderProvider → children (+ skip link)
layout chrome → components/layout/navbar | footer
features/* → ui/primitives, ui/effects, ui/animation, theme kits, hooks
sections/* → ui/*, layout pieces, feature UI
```

Detailed moves: `FILE_MOVES.md`.

## 9. Audit status

- [x] Stack / tooling
- [x] Routes listed
- [x] High-level tree
- [x] Baseline `tsc` / lint / build
- [x] Largest TSX hotspots listed
- [x] Dead-export scan (Knip — clean after ignores)
- [x] A11y notes + nav Escape test
- [ ] Per-route dependency lists (optional depth)
- [ ] Full asset reference audit
- [ ] Lighthouse (needs system Chrome)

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

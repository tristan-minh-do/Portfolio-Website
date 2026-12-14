# Testing

## Current state

| Layer | Status |
|-------|--------|
| Unit | None |
| E2E | None (Playwright to be added) |
| Visual | None — baselines pending Phase 2 |
| Typecheck | Manual `npx tsc --noEmit` — **green after type-import fix** |
| Lint | `npm run lint` |
| Build | `npm run build` |

## Baseline commands

```bash
npm run lint
npx tsc --noEmit
npm run build
npm run start   # for production-like screenshots when ready
```

## Pre-existing failures

See `PROGRESS.md` / `PROJECT_AUDIT.md` (C1). Record lint/build output here when captured.

### tsc (2026-05-14)

- **Before fix:** `CSSProperties` / `ReactNode` undefined in CTA section (C1).
- **After type-only import fix:** `npx tsc --noEmit` exit 0.

### lint (2026-05-14)

Exit 0 — **0 errors, 3 warnings** (full log: `docs/refactor/baseline-lint.txt`):

- `cta-with-masonry-images.tsx` — unused `IconArrowRight`
- `cta-with-right-gradient-and-animation.tsx` — unused `CtaButton`
- `page-loader.tsx` — unused eslint-disable for exhaustive-deps

### build (2026-05-14)

- **Before fix:** exit 1 — same C1 TS errors (`baseline-build.txt`).
- **After fix:** exit 0 — 20 static routes generated (`baseline-build-after-tsc-fix.txt`).

## Visual regression plan

Viewports: 360×800, 390×844, 430×932, 768×1024, 1024×768, 1280×800, 1440×900, 1920×1080.

Per important route:

- Full page
- Key sections
- Nav / mobile menu
- Theme light + dark where applicable
- Reduced-motion variants for motion-heavy pages

Store originals under `docs/refactor/baselines/` (git-lfs or compressed as needed) — **never auto-update to hide regressions**.

## Functional inventory (draft)

| Area | Checks |
|------|--------|
| Nav | Links to about/projects/contact; mobile menu |
| Home | Hero ripple, CTAs, scroll sections |
| Projects | Index + child project pages load |
| Contact | Form validation without real submit |
| Auth | Page renders |
| Theme | Toggle light/dark |
| 404 | Full-viewport not-found + ripple/spotlight |
| Loader | Heavy routes show loader until ready |
| Keyboard | Focusable controls, skip traps |

## Console watchlist

Runtime exceptions, React warnings, hydration errors, missing assets, failed network, invalid nesting, missing keys.

## Contact / external

Never send real contact messages or mutate production data in tests.

# Performance

## Baseline conditions

- Next.js 16.5 production build (`npm run build`)
- Local server on `:3000`
- Comparable cold/warm conditions; do not invent gains

## Build / route shape

- 20 static App Router routes prerender successfully
- Client surface remains large (~200 `"use client"` files) — intentional until proven SSR-safe splits exist
- Removed unused npm weight (`@tsparticles/*`, `dotted-map`, `next-view-transitions`, …) — see DELETION_LOG

## Navigation timing snapshot

Command: `npm run test:perf` → `docs/refactor/perf/nav-metrics.json`  
Viewport 1280×800, reduced motion (captured 2026-12-14).

| Route | FCP (ms) | DCL (ms) | Load (ms) | Transfer (bytes) |
|-------|----------|----------|-----------|------------------|
| `/` | 120 | 46 | 51 | ~4k encoded |
| `/about/work` | 432 | 22 | 54 | ~4k encoded |
| `/projects/webDev` | 1112 | 12 | 1099 | ~4k encoded |
| `/projects/productDes/pulse` | (no FP paint entry) | 16 | 17 | ~4k encoded |

Captured 2026-12-14 after chrome moves (warm local production). Absolute numbers vary by machine; use for before/after on the same host. Heavy project routes remain slower (expected — client kits / loaders).

## Lighthouse

CLI still blocked here: Edge is installed, but `chrome-launcher` fails (`waiting for dynamic debugging port`) under this agent environment. Capture manually via DevTools and drop JSON under `docs/refactor/perf/` when available. Until then treat Lighthouse as **waived for automation** with nav-timing as the comparable before/after signal.

## Rules

- Do not remove animations, blur, gradients, or textures for scores
- Do not mass-add `useMemo` / `useCallback`
- Lazy-load only when it cannot shift layout or delay hero motion incorrectly

## Next measurements

1. Re-run `npm run test:perf` after client/server boundary changes
2. Optional local Lighthouse mobile+desktop for `/` and one heavy route
3. Route JS weight via Next analyzer if enabled later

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
| `/` | 176 | 144 | 215 | ~25k |
| `/about/work` | 140 | 130 | 186 | ~30k |
| `/projects/webDev` | 1064 | 1013 | 1209 | ~40k |
| `/projects/productDes/pulse` | 1008 | 921 | 1045 | ~50k |

Heavy project routes are slower (expected — client kits / loaders). Re-run after boundary changes and compare.

## Lighthouse

CLI blocked in this environment (no system Chrome). Capture manually via DevTools and drop JSON under `docs/refactor/perf/` when available.

## Rules

- Do not remove animations, blur, gradients, or textures for scores
- Do not mass-add `useMemo` / `useCallback`
- Lazy-load only when it cannot shift layout or delay hero motion incorrectly

## Next measurements

1. Re-run `npm run test:perf` after client/server boundary changes
2. Optional local Lighthouse mobile+desktop for `/` and one heavy route
3. Route JS weight via Next analyzer if enabled later

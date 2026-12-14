# Performance

## Baseline conditions

- Next.js 16.5 production build (`npm run build`) after dead-code wave `4dfb86b`
- Measurements should use comparable cold/warm conditions; do not invent gains

## Build / route shape (post cleanup)

- 20 static App Router routes prerender successfully
- Client surface remains large (~200 `"use client"` files) — intentional until proven SSR-safe splits exist

## Bundle / runtime

| Metric | Before refactor | After current wave | Notes |
|--------|-----------------|--------------------|-------|
| `next build` | Failed (TS C1) → then green | Green | Type-import fix first |
| Unused npm weight | Included tsparticles, etc. | Removed verified unused packages | See DELETION_LOG |
| LCP / CLS / INP | Not yet instrumented | Pending | Use Lighthouse or Playwright metrics under fixed network |

## Rules

- Do not remove animations, blur, gradients, or textures for scores
- Do not mass-add `useMemo` / `useCallback`
- Lazy-load only when it cannot shift layout or delay hero motion incorrectly

## Next measurements

1. Capture route JS weight via Next build analyzer or `SOURCEMAP` tooling if available
2. Home + one heavy project page Lighthouse (mobile + desktop) saved under `docs/refactor/perf/`
3. Compare after any client/server boundary changes

# Performance evidence

Capture measurements here under comparable conditions. Do not invent gains.

## How to capture

```bash
npm run build
# Optional: Lighthouse against production server
npm run start
# Then run Lighthouse (Chrome DevTools or CLI) for / and one heavy project route
```

## Baseline notes (refactor tip ~`88bc1c7`+)

| Check | Result |
|-------|--------|
| `next build` | 20 static routes; Turbopack compile ~1s class |
| Client surface | Still high `"use client"` density — intentional until SSR-safe splits proven |
| Removed weight | Unused `@tsparticles/*`, `dotted-map`, `next-view-transitions`, etc. (see DELETION_LOG) |

## Rules

- Do not remove animations/blur/gradients for scores
- Record mobile + desktop when capturing Lighthouse
- Save JSON/HTML reports beside this README when available

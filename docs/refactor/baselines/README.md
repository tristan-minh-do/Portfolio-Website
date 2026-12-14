# Visual baselines

| Folder | Purpose |
|--------|---------|
| `original/` | Immutable capture at refactor start — **do not overwrite to hide regressions** |
| `post/` | Optional post-change captures for side-by-side review |

Regenerate originals only with explicit intent:

```bash
npm run build
npm run start   # or reuse existing :3000
npm run test:baselines
```

Capture settings: light theme, reduced motion, full-page PNG, all routes × 8 viewports.

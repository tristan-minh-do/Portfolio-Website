# Deletion Log

No deletions yet. Static analysis hits require manual verification before removal.

| Date | Path / dependency | Evidence | Reason | Verification | Recovery commit |
|------|-------------------|----------|--------|--------------|-----------------|
| 2026-05-14 | Dead `CtaButton` + PRESS helpers in `cta-with-right-gradient-and-animation.tsx` | eslint unused; CTA uses `PillButton` only | Remove dead local UI | lint+typecheck exit 0 | pending |
| 2026-05-14 | Unused `IconArrowRight` import in `cta-with-masonry-images.tsx` | eslint unused | Cleanup | lint exit 0 | `8e7534b` |
| 2026-05-14 | `agency/pages/hero/gradient-grid.tsx` + re-export | No importers; hero uses ripple | Dead after hero swap | typecheck+lint+smoke | pending |
| 2026-05-14 | npm `cn` | No `from "cn"` in src; local `cn` in `lib/utils` | Duplicate unused dep | typecheck+lint | pending |

## Candidates (not deleted)

| Path | Status | Notes |
|------|--------|-------|
| — | — | — |

## Rules

1. Search static + dynamic + string + public URL + config + tests.
2. Small batches; restore immediately on regression.
3. Never delete solely on filename/age or Knip alone.

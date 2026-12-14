# Deletion Log

No deletions yet. Static analysis hits require manual verification before removal.

| Date | Path / dependency | Evidence | Reason | Verification | Recovery commit |
|------|-------------------|----------|--------|--------------|-----------------|
| 2026-05-14 | Dead `CtaButton` + PRESS helpers in `cta-with-right-gradient-and-animation.tsx` | eslint unused; CTA uses `PillButton` only | Remove dead local UI | lint+typecheck exit 0 | pending |
| 2026-05-14 | Unused `IconArrowRight` import in `cta-with-masonry-images.tsx` | eslint unused | Cleanup | lint exit 0 | pending |

## Candidates (not deleted)

| Path | Status | Notes |
|------|--------|-------|
| `src/components/features/agency/pages/hero/gradient-grid.tsx` | Confirmed unused (imports) | No importers outside self + re-export in `agency/pages/index.ts`; home hero uses `BackgroundRippleEffect`. Still do not delete until Phase 10 batch + build/visual verify |
| npm package `cn` | Confirmed unused (src imports) | No `from "cn"` in `src/`; still verify package scripts/tooling before uninstall |

## Rules

1. Search static + dynamic + string + public URL + config + tests.
2. Small batches; restore immediately on regression.
3. Never delete solely on filename/age or Knip alone.

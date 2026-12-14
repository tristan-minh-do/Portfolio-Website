# Refactor Progress

## Goal

Behavior-preserving architectural refactor of the portfolio website while preserving visuals, animations, and functionality.

## Recovery

| Item | Value |
|------|-------|
| Branch | `portfolio-refactor` |
| Start | `5a8aba2` |
| Tip | `c921924`+ (see `git log -1`) |
| Secrets | never commit `.env*` |
| Push / destructive git | forbidden without approval |

## Status

| Area | State |
|------|-------|
| Phases 0–2 | Complete |
| Deletion waves | Ongoing / multiple complete |
| A11y (landmarks, skip link) | Partial |
| SEO metadata | Complete for all routes |
| Perf evidence | nav-metrics.json captured; Lighthouse blocked here |
| Dark baselines | Subset (12) captured |
| Acceptance | **Not complete** |

## Gates

`typecheck` · `lint` · `build` · `test:e2e` — last verified green this session.

## Next safe action

1. Commit perf metrics + PERFORMANCE update.
2. Prefer Phase 4 moves with full importer maps only.
3. Expand dark baselines / mobile menu visual states when time allows.
4. Do not merge dual compare-sliders or kit footers without visual proof.

## Blockers

Lighthouse CLI needs system Chrome. Goal remains active.

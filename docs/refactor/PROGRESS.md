# Refactor Progress

## Goal

Behavior-preserving architectural refactor while preserving visuals, animations, and functionality.

## Recovery

| Item | Value |
|------|-------|
| Branch | `portfolio-refactor` |
| Start | `5a8aba2` |
| Tip | see `git log -1` |
| Secrets / push / destructive git | forbidden without approval |

## Status

| Area | State |
|------|-------|
| Phases 0–2 | Complete |
| Phase 4 moves | `useOutsideClick`, `useCalEmbed`, `useTypewriter` → `src/hooks` |
| Deletion / cleanup waves | Multiple complete |
| A11y | Landmarks, skip link, nav/footer names, mobile menu buttons + Escape |
| SEO | All routes + layout |
| Perf | `nav-metrics.json` captured |
| Dark baselines | 36 (all routes × 2 viewports) |
| Token consistency | blender page `#0a0a0a` → `bg-background-dark` |
| Acceptance | **Not complete** |

## Gates

`typecheck` · `lint` · `build` · `test:e2e` — verify after each batch.

## Next safe action

1. Commit this batch (hooks moves, mobile a11y, dark baselines, token fix).
2. Continue importer-mapped Phase 4 moves only.
3. Expand COMPONENT_INVENTORY for UI primitives/effects remaining gaps.
4. Avoid dual compare-slider merge / kit footer consolidation / globals rewrite.

## Blockers

Lighthouse needs system Chrome. Goal remains active.

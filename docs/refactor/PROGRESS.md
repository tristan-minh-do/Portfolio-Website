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
| Phase 4 moves | Shared hooks → `src/hooks`; `PageHeader` → `ui/primitives` |
| Deletion / cleanup | Multiple waves; Knip clean |
| A11y | Landmarks, skip, mobile dialog/Escape, contact labels, nav SSR fix, Radix modals |
| SEO | All routes + layout |
| Perf | `nav-metrics.json` |
| Baselines | 144 light + 36 dark |
| Token consistency | Blender + inference `#0a0a0a` → `bg-background-dark` |
| Functional e2e | Contact labels, theme toggle, desktop Contact nav |
| Cal.com links | Agency button uses `CONSTANTS.CALCOM_LINK` |
| Visual spot-check | Band analysis in `VISUAL_DIFF_NOTES.md`; vibeData mid-demo RNG/autoplay stabilized |
| Acceptance map | `ACCEPTANCE.md` (not all proven) |
| Acceptance | **Not complete** |

## Gates

`typecheck` · `lint` · `build` · `test:e2e`

## Next safe action

1. Re-run `test:visual-spot` after vibeData skeleton determinism; document remaining deltas.
2. Keep dual compare-sliders / kit footers / globals rewrite parked.
3. Optional Lighthouse when system Chrome is available.
4. Keep updating `ACCEPTANCE.md`; do not mark goal complete until every row is proven.

## Blockers

Lighthouse needs system Chrome. Goal remains active.

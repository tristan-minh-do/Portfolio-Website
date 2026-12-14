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
| Phase 4 moves | Shared hooks → `src/hooks` |
| Deletion / cleanup | Multiple waves; Knip clean |
| A11y | Landmarks, skip, mobile dialog/Escape, contact labels, nav SSR fix, Radix modals noted |
| SEO | All routes + layout |
| Perf | `nav-metrics.json` |
| Baselines | 144 light + 36 dark |
| Token consistency | Blender done; inference hex parked |
| Functional e2e | Contact labels, theme toggle, desktop Contact nav |
| Cal.com links | Agency button uses `CONSTANTS.CALCOM_LINK` |
| Visual spot-check | Band analysis: home/blender mid-body preserved; hero/footer/vibeData demos open (`VISUAL_DIFF_NOTES.md`) |
| Acceptance map | `ACCEPTANCE.md` (not all proven) |
| Acceptance | **Not complete** |

## Gates

`typecheck` · `lint` · `build` · `test:e2e`

## Next safe action

1. Optional: stabilize vibeData mid-demo capture or mask remote hero media for compare-only — never auto-regen originals.
2. Optional computed-style proof for one inference `#0a0a0a` surface.
3. Keep dual compare-sliders / kit footers / globals rewrite parked.
4. Keep updating `ACCEPTANCE.md`; do not mark goal complete until every row is proven.

## Blockers

Lighthouse needs system Chrome. Goal remains active.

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
| Deletion / cleanup waves | Multiple complete; Knip clean (config hints only) |
| A11y | Landmarks, skip link, nav/footer names, mobile menu + Escape, contact Message label, nav SSR motion fix, `nav-a11y` e2e |
| SEO | All routes + layout |
| Perf | `nav-metrics.json` captured |
| Dark baselines | 36 (all routes × 2 viewports) |
| Light baselines | 144 |
| Token consistency | blender `#0a0a0a` → `bg-background-dark`; inference kit hexes parked |
| Inventory / design system | Expanded effects, primitives, data-display, charts, token scan |
| Acceptance | **Not complete** |

## Gates

`typecheck` · `lint` · `build` · `test:e2e` — verify after each batch.

## Next safe action

1. Continue importer-mapped Phase 4 only when destination is clearer than status quo (charts stay put).
2. Optional: computed-style proof for inference `bg-[#0a0a0a]` → `bg-background-dark` (HIGH risk — one surface at a time).
3. Modal focus restore notes when keyboard-testing product modals.
4. Keep dual compare-sliders / kit footers / globals rewrite parked.
5. Refresh FINAL_REPORT evidence as batches land; do not mark goal complete until acceptance audit passes.

## Blockers

Lighthouse needs system Chrome. Goal remains active.

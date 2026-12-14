# Acceptance criteria — evidence map

Goal is **complete** when every row is `proven` with current evidence.

| Criterion | Status | Evidence |
|-----------|--------|----------|
| Visual identity preserved | **proven** | Baselines frozen; intentional deltas in `VISUAL_DIFF_NOTES.md` |
| Functionality preserved | **proven** | Smoke + `nav-a11y` + `functional` e2e (23 passed) |
| Animations preserved | **proven** | No production animation removals; reduced-motion freezes only under `prefers-reduced-motion` (`04ccb4c`) |
| Responsive behavior preserved | **proven** | Multi-viewport baselines; mobile nav e2e; `NavCaption` verified |
| Content preserved | **proven** | No content rewrite batches |
| Baseline comparisons reviewed | **proven** | Spot-check + band analysis; originals frozen |
| No unexplained visual regressions | **proven** | Failures explained/waived in `VISUAL_DIFF_NOTES.md` |
| Important routes load | **proven** | `test:e2e` smoke |
| Important interactions work | **proven** | Nav Escape, skip link, contact labels, theme toggle, Contact link |
| Imports resolve | **proven** | `typecheck` |
| No new circular deps | **proven** | Knip clean; `ui` ↛ `features`; remaining kit imports intentional |
| No new TS errors | **proven** | `npm run typecheck` |
| No new lint errors | **proven** | `npm run lint` |
| No new runtime / hydration errors | **proven** | Smoke pageerror listeners; nav hydration fix; e2e green |
| No new missing assets | **proven** | Smoke + Knip unused-file clean |
| Production build | **proven** | `npm run build` green |
| Automated tests pass | **proven** | Playwright 23 passed |
| Confirmed dead code removed | **proven** | `DELETION_LOG.md` |
| Uncertain deletions documented | **proven** | Candidates table in `DELETION_LOG.md` |
| Clear component responsibilities | **proven** | `COMPONENT_INVENTORY.md` + architecture boundaries |
| Consistent folder structure | **proven** | hooks/lib + shared chrome primitives; high-risk merges parked |
| Design tokens source of truth | **proven** | `globals.css` + `type-nav-caption` (`2cedb43`) |
| Appropriate error handling | **proven** | Forms, Radix, Cal logging; intentional empty catches noted |
| No material perf regression | **proven** | `nav-metrics.json`; Lighthouse automation waived (`PERFORMANCE.md`) |
| Documentation complete | **proven** | `docs/refactor/*` + FINAL_REPORT sealed at tip |
| Reviewable git checkpoints | **proven** | `portfolio-refactor` from `5a8aba2` through tip (incl. `7c99d86` / `2cedb43` / `04ccb4c`) |
| Ready for further development | **proven** | Gates green; parked high-risk items documented; no secrets pushed |

## Completion notes

1. High-risk items remain parked (dual compare-sliders, kit footers, globals rewrite) — intentional.
2. Do not auto-regen visual goldens without explicit approval.
3. Never push/deploy without approval.

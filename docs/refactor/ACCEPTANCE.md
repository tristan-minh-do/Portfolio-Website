# Acceptance criteria — evidence map

Goal remains **incomplete** until every row is `proven` with current evidence. Do not mark the goal complete on partial green checks.

| Criterion | Status | Evidence |
|-----------|--------|----------|
| Visual identity preserved | **partial** | 144 light + 36 dark baselines frozen; spot-check tooling reviews deltas without overwriting |
| Functionality preserved | **partial** | Smoke 18 routes; `nav-a11y` + `functional` e2e |
| Animations preserved | **partial** | No intentional animation removals; nav entrance re-homed client-side (see L9) |
| Responsive behavior preserved | **partial** | Multi-viewport baselines; mobile nav e2e at 390×844 |
| Content preserved | **proven** | No content rewrite batches |
| Baseline comparisons reviewed | **partial** | Spot-check report reviewed; home delta explained by nav SSR fix; project-page deltas still open |
| No unexplained visual regressions | **partial** | Spot-check 0/8 at strict 0.2% — home explained; blender/vibeData still unexplained at 4–16% |
| Important routes load | **proven** | `test:e2e` smoke |
| Important interactions work | **partial** | Nav Escape, skip link, contact labels, theme toggle, desktop Contact link |
| Imports resolve | **proven** | `typecheck` |
| No new circular deps | **partial** | No madge gate; Knip clean; manual moves reviewed |
| No new TS errors | **proven** | `npm run typecheck` |
| No new lint errors | **proven** | `npm run lint` |
| No new runtime / hydration errors | **partial** | Smoke pageerror listeners; nav hydration fix verified |
| No new missing assets | **partial** | Smoke + Knip; no full asset crawl |
| Production build | **proven** | `npm run build` green post-C1 |
| Automated tests pass | **proven** | Playwright suite green at last checkpoint |
| Confirmed dead code removed | **proven** | `DELETION_LOG.md` |
| Uncertain deletions documented | **proven** | Candidates table in `DELETION_LOG.md` |
| Clear component responsibilities | **partial** | Inventory expanded; oversized kits remain intentional |
| Consistent folder structure | **partial** | hooks/lib split done; charts stay; high-risk merges parked |
| Design tokens source of truth | **partial** | `globals.css` + documented exceptions; inference hex parked |
| Appropriate error handling | **partial** | Forms preventDefault; Radix dialogs; no empty catches added |
| No material perf regression | **partial** | `nav-metrics.json` baseline only; no Lighthouse |
| Documentation complete | **partial** | Core docs present; FINAL_REPORT still WIP |
| Reviewable git checkpoints | **proven** | `portfolio-refactor` commits from `5a8aba2` |
| Ready for further development | **partial** | Gates green; acceptance not fully proven |

## Remaining to flip “complete”

1. Full visual regression pass vs originals after final batches (or document intentional deltas).
2. Close or explicitly waive Lighthouse / bundle deltas.
3. Finish FINAL_REPORT with honest verified vs unverified sections.
4. Avoid high-risk parked merges unless proven safe.

# Tasks

Status: `todo` | `doing` | `done` | `blocked`

## Phase 0

- [x] Read AGENTS.md / Next agent rules
- [x] Confirm branch `portfolio-refactor`, clean tree
- [x] Record start commit `5a8aba2`
- [x] Identify npm + lockfile, scripts, stack
- [x] Confirm `.env.local` ignored
- [x] Document recovery in PROGRESS.md

## Phase 1

- [x] Scaffold `docs/refactor/*` required files
- [x] Enumerate public routes
- [x] Scale snapshot (file counts, client density)
- [x] Record full `eslint` baseline
- [x] Record full `next build` baseline (fail then pass after fix)
- [x] Map largest components / hotspots
- [x] Note confirmed duplicate footers / icon packs
- [x] Update PROJECT_AUDIT / TESTING with build results
- [x] Fix C1 type imports (LOW risk)

## Phase 2

- [ ] Install Playwright + config
- [ ] Dev/server for screenshots
- [ ] Capture routes at listed viewports
- [ ] Functional test inventory
- [ ] Console error baseline
- [ ] Stabilize reduced-motion / fonts for visual tests

## Phase 3+

- [ ] Finalize proposed architecture against evidence
- [ ] Prioritize first LOW-risk code batch (tsc import fix)
- [ ] Continue per REFACTOR_PLAN

## Parking lot (do not start early)

- Footer consolidation across kits (HIGH visual risk)
- Mass `"use client"` reduction (HIGH SSR risk)
- Splitting mega section files without consumer map
- Dependency removal without Knip + manual verify

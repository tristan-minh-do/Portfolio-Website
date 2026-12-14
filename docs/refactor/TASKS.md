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

- [x] Install Playwright + config
- [x] Capture routes at listed viewports (144 originals)
- [x] Route smoke tests (18/18)
- [x] Functional test inventory (draft in TESTING.md)
- [x] Console pageerror baseline via smoke (clean)
- [x] Stabilize reduced-motion / fonts for static baselines
- [ ] Section/nav/hover/dark baselines
- [ ] Normal-motion animation frames

## Phase 3+

- [x] Draft architecture (ARCHITECTURE.md) — refine as moves happen
- [x] First LOW-risk code batch (tsc import fix)
- [ ] Clear remaining lint warnings
- [ ] Continue per REFACTOR_PLAN

## Parking lot (do not start early)

- Footer consolidation across kits (HIGH visual risk)
- Mass `"use client"` reduction (HIGH SSR risk)
- Splitting mega section files without consumer map
- Dependency removal without Knip + manual verify

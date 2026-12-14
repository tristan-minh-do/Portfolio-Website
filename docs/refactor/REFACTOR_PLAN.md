# Refactor Plan

Behavior-preserving. Visual experience wins over structural purity.

## Strategy

1. **Safety first** — isolated branch, documented recovery, no secrets, no destructive git.
2. **Evidence first** — audit + baselines before UI-risk edits.
3. **Small batches** — move/fix/delete → typecheck → lint → affected routes → visual check → commit.
4. **Risk-tiered verification** — stronger checks for CSS, DOM, motion, shared UI.
5. **Delete only confirmed dead code** — uncertain files stay + documented.

## Phase order

| Phase | Focus | Exit criteria |
|-------|--------|---------------|
| 0 | Git safety, tooling | Branch clean, recovery documented |
| 1 | Full audit + docs | Required docs exist; confirmed vs suspected |
| 2 | Baselines | Screenshots, functional inventory, lint/tsc/build recorded |
| 3 | Architecture design | Proposed tree + boundaries agreed in docs |
| 4 | Safe moves | FILE_MOVES updated; imports green |
| 5 | Component refactors | Clearer ownership; no visual change |
| 6 | Aceternity / animation cleanup | Dupes removed only when proven identical |
| 7 | Design system / CSS | Tokens single source; computed style parity |
| 8 | TypeScript / quality | Fewer `any`; no suppressions |
| 9 | Error handling | Appropriate boundaries only |
| 10 | Deletions / deps | DELETION_LOG + build green |
| 11 | Performance | Measured; no animation removal |
| 12 | Accessibility | Non-visual first; visual a11y deferred for review |
| 13 | Continuous verification | Protocol followed every batch |
| 14 | Final docs + report | Acceptance checklist evidence |

## Near-term backlog (priority)

1. Finish Phase 1 depth (lint/build baselines, importer hotspots).
2. Install Playwright; capture route gallery at required viewports.
3. Fix **pre-existing** `CSSProperties` / `ReactNode` imports (LOW risk type-only) after recording as baseline — then re-baseline `tsc`.
4. Add `typecheck` script; optional Knip later for dead code (verify all hits).
5. Low-risk: remove unused imports; document `GradientGrid` orphan status.
6. Medium: consolidate only proven duplicate utilities — not footers until visual parity proven (kit footers may be intentionally distinct).

## Out of scope

- Redesign / new UI framework / replacing Aceternity.
- Major dependency upgrades without a concrete bug.
- Clerk/Neon backend feature work (unless required for compile).
- Pushing to remote or deploying.
- Destructive git / secret commits.

## Conflict rule

If cleaner architecture fights the live UI → **keep the UI**, document the trade-off in `LEARNING.md`.

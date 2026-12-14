# Tasks

## Done

- [x] Phase 0 safety + recovery docs
- [x] Phase 1 audit docs scaffold
- [x] Fix CTA type imports / restore build
- [x] Playwright smoke + 144 light baselines
- [x] Dark baselines all routes × 390/1280 (36)
- [x] Dead code waves (GradientGrid, cn, tsparticles, wrappers, …)
- [x] `<main>` landmarks + skip link
- [x] getSEO on all routes
- [x] Nav timing perf capture (`test:perf`)
- [x] Phase 4: shared hooks → `src/hooks`
- [x] Mobile nav buttons + dialog + Escape
- [x] Token scan documented; blender equivalence applied
- [x] COMPONENT_INVENTORY expanded (effects, primitives, data-display, charts, animation)
- [x] Contact form Message field uses real `<label htmlFor>`
- [x] Knip re-run: no unused-file hits (hints only)
- [x] Fix Motion SSR nav stuck off-screen; add `nav-a11y` e2e
- [x] Functional e2e: contact labels, theme toggle, desktop Contact nav
- [x] Agency Cal button → `CONSTANTS.CALCOM_LINK`; drop unused `LOGIN_LINK`
- [x] `ACCEPTANCE.md` evidence map
- [x] Radix product modals documented as already focus-trapping
- [x] `test:visual-spot` (pixelmatch) + first report (originals not overwritten)
- [x] Explain spot-check bands (`VISUAL_DIFF_NOTES.md`); mid-body gate for structure
- [x] VibeData skeleton RNG → deterministic + reduced-motion
- [x] Inference nested `#0a0a0a` → `bg-background-dark`
- [x] `PageHeader` → `ui/primitives` (fix ui→features boundary)
- [x] `Container` → `ui/primitives`; site Logo + social icons → layout/ui
- [x] `NavCaption` + `type-nav-caption` for mobile nav (no glitter); remove subcaption pill
- [x] Reduced-motion freezes: Vortex, AnimatedBeam, StickyScroll bg
- [x] Waive vibeData mid-body kit-demo drift vs frozen goldens (documented)

## Now / next

- [x] Checkpoint chrome / NavCaption / reduced-motion batches
- [x] FINAL_REPORT + ACCEPTANCE sealed
- [ ] Optional Lighthouse JSON from DevTools (outside goal; waived)

## Parking lot (high risk — do not start lightly)

- Merge dual compare-slider demos
- Consolidate kit footers
- Mass `"use client"` → server conversion
- globals.css token rewrite without computed-style diffs
- Move `components/charts` into `ui/` without consumer need

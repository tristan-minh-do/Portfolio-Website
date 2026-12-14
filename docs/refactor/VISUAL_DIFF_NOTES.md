# Visual spot-check notes

Originals under `baselines/original/` are **frozen**. Spot-check never overwrites them.

## Commands

```bash
npm run test:visual-spot
```

Report: `docs/refactor/baselines/spot-check/report.json` (includes `bands` + `structureStatus`).

## Repeat-run noise (same build, back-to-back)

| Route | Ratio |
|-------|-------|
| `/contact` | ~0.0004 |
| `/projects/devAI/blenderPlugin` | `0` |

## Band findings (390×844)

| Route | 0–844 (hero) | 844–1500 | 1500–4000 (mid-body) | 4000–end (footer) |
|-------|--------------|----------|----------------------|-------------------|
| Home | Differs — nav was SSR-stuck off-screen in originals | **0** | **0** | Differs — footer chrome |
| Contact | ~0.5–1% AA | ~0 | ~0 | n/a / small |
| Blender | High — hero media / dashboard | High — continues hero stack | **~0.3%** | **~0** |
| VibeData | ~0.7% | **0** | **~16%** — kit demo zone | **~0** |

Blender with nav forced off-screen (simulating original SSR bug) still ~3.9% overall — residual is **hero landscape/dashboard**, not chrome.

## Gate policy

- `status`: full-page vs `maxDiffRatio` 0.002 (informational while goldens predate nav fix).
- `structureStatus`: mid-body `1500–4000` ≤ 0.01 — process exits non-zero only when this fails.
- Home + blender mid-body should pass; vibeData mid-body remains an open kit-animation item.
- Do **not** auto-regen originals to force green full-page scores.

## Intentional / explained deltas (do not treat as regressions)

| Band | Route | Cause | Action |
|------|-------|-------|--------|
| Hero / nav | Home (and others) | Originals captured while Motion SSR left nav at `translateY(-80)` | Keep fix; do not regen to match broken nav |
| Footer | Home | Footer chrome vs older goldens; copyright still uses glitter `type-subcaption` (pill removed) | Accept |
| Mobile nav labels | (menu open only) | `NavCaption` / `type-nav-caption` replaces glitter `type-subcaption` | Intentional UX fix; not in closed-menu baselines |
| Site-wide glitter chips | Any `type-subcaption` | Rounded-full `::before` pill removed; glimmer kept | Intentional; regen only with approval |
| Hero media | Blender | Remote landscape / dashboard volatility | Structure gate uses mid-body |
| Mid-body | VibeData | Kit demos (Vortex canvas, beams, sticky, compare) vs older captures — not a layout regression | **Waived for structure gate** until explicit golden regen; reduced-motion freezes added for a11y/determinism |

## Conclusions

1. Home **body** is pixel-preserved; hero delta = intentional nav SSR fix; footer delta = footer chrome vs older goldens.
2. Blender **below-hero structure** is preserved; hero media band is unstable vs frozen goldens (remote landscape / dashboard).
3. VibeData mid-page still fails mid-body vs frozen goldens (~16%) after removing `Math.random` Motion timings / reduced-motion autoplay pause — remaining drift is kit demos (beams/sticky/compare) vs older captures, not RNG. Don’t raise tolerances to hide it; optional explicit golden regen later.

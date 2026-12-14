# Deletion Log

No deletions yet. Static analysis hits require manual verification before removal.

| Date | Path / dependency | Evidence | Reason | Verification | Recovery commit |
|------|-------------------|----------|--------|--------------|-----------------|
| 2026-05-14 | Dead `CtaButton` + PRESS helpers in `cta-with-right-gradient-and-animation.tsx` | eslint unused; CTA uses `PillButton` only | Remove dead local UI | lint+typecheck exit 0 | pending |
| 2026-05-14 | Unused `IconArrowRight` import in `cta-with-masonry-images.tsx` | eslint unused | Cleanup | lint exit 0 | `8e7534b` |
| 2026-05-14 | `agency/pages/hero/gradient-grid.tsx` + re-export | No importers; hero uses ripple | Dead after hero swap | typecheck+lint+smoke | `f2bec1d` |
| 2026-05-14 | npm `cn` | No `from "cn"` in src; local `cn` in `lib/utils` | Duplicate unused dep | typecheck+lint | `f2bec1d` |
| 2026-05-14 | `ui/effects/hero-highlight.tsx` | Knip + no TS importers | Dead effect | typecheck+lint+build | pending |
| 2026-05-14 | `charts/bar-chart-interactive.tsx`, `radar-chart-multiple-legend.tsx` | Knip + no importers | Dead charts | typecheck+lint+build | pending |
| 2026-05-14 | `public/icons/brand.tsx`, `public/illustrations/{blur,lines}.tsx` | Knip + no refs | Misplaced unused TSX in public | build | pending |
| 2026-05-14 | One-off `scripts/*.mjs` (36 files) | Not in package.json; archived | Migration leftovers | archived under `docs/refactor/archived-scripts/` | pending |
| 2026-05-14 | npm `@tsparticles/*`, `dotted-map`, `next-view-transitions`, `react-wrap-balancer`, `mini-svg-data-uri`, `@base-ui/react` | Knip + no src imports | Unused runtime deps | typecheck+lint+build | pending |

| 2026-05-14 | `FeatureSectionBentoSkeletons()` wrapper | No importers; skeletons/`Card` still used via misc cards | Dead section wrapper | typecheck+lint+smoke | pending |
| 2026-05-14 | `GenerateReveal` component | Only `useGenerateReveal` imported | Dead wrapper | typecheck+lint | pending |
| 2026-05-14 | `MeshGradient` re-export from `sections/forms` | Consumers import `ui/effects` | Misplaced barrel export | typecheck | pending |
| 2026-05-14 | `export` on `siteConfig` | Only used inside `seo.ts` | Narrow export surface | typecheck | pending |

## Candidates (not deleted — keep)

| Path | Status | Notes |
|------|--------|-------|
| Neon packages / `neon.ts` / `lib/db.ts` / `lib/source.ts` | Keep | Upcoming backend / fumadocs loader |
| `fumadocs-ui`, blog MDX, `mdx-components.tsx` | Keep | Content pipeline / conventions |
| Feature kit `index.ts` barrels | Keep | Public kit surfaces |
| `prettier-plugin-tailwindcss`, Tailwind CSS packages | Keep | CSS/`@import` / Prettier (Knip false positives) |
| Dual `compare-slider` demos | Keep | Intentionally different wrappers/defaults |
| Uncertain unused deps | Hold | Re-verify before next uninstall wave |

## Rules

1. Search static + dynamic + string + public URL + config + tests.
2. Small batches; restore immediately on regression.
3. Never delete solely on filename/age or Knip alone.

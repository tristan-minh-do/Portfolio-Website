# Deletion Log

Static analysis hits require manual verification before removal.

| Date | Path / dependency | Evidence | Reason | Verification | Recovery commit |
|------|-------------------|----------|--------|--------------|-----------------|
| 2026-12-14 | Dead `CtaButton` + PRESS helpers in CTA section | eslint unused; CTA uses `PillButton` | Remove dead local UI | lint+typecheck | `8e7534b` |
| 2026-12-14 | Unused `IconArrowRight` import in masonry CTA | eslint unused | Cleanup | lint | `8e7534b` |
| 2026-12-14 | `agency/pages/hero/gradient-grid.tsx` + re-export | No importers; hero uses ripple | Dead after hero swap | typecheck+lint+smoke | `f2bec1d` |
| 2026-12-14 | npm `cn` | No `from "cn"` in src; local `cn` in `lib/utils` | Duplicate unused dep | typecheck+lint | `f2bec1d` |
| 2026-12-14 | `ui/effects/hero-highlight.tsx` | Knip + no TS importers | Dead effect | typecheck+lint+build | `4dfb86b` |
| 2026-12-14 | Dead chart variants under `components/charts` | Knip + no importers | Dead charts | typecheck+lint+build | `4dfb86b` |
| 2026-12-14 | `public/icons/brand.tsx`, unused public illustrations TSX | Knip + no refs | Misplaced unused TSX in public | build | `4dfb86b` |
| 2026-12-14 | One-off `scripts/*.mjs` (archived) | Not in package.json | Migration leftovers | archived under `docs/refactor/archived-scripts/` | `4dfb86b` |
| 2026-12-14 | npm `@tsparticles/*`, `dotted-map`, `next-view-transitions`, `react-wrap-balancer`, `mini-svg-data-uri`, `@base-ui/react` | Knip + no src imports | Unused runtime deps | typecheck+lint+build | `4dfb86b` |
| 2026-12-14 | `FeatureSectionBentoSkeletons()` wrapper | No importers; skeletons/`Card` still used | Dead section wrapper | typecheck+lint+smoke | `99e9bdb` |
| 2026-12-14 | `GenerateReveal` component | Only `useGenerateReveal` imported | Dead wrapper | typecheck+lint | `99e9bdb` |
| 2026-12-14 | `MeshGradient` re-export from `sections/forms` | Consumers import `ui/effects` | Misplaced barrel export | typecheck | `99e9bdb` |
| 2026-12-14 | `export` on `siteConfig` | Only used inside `seo.ts` | Narrow export surface | typecheck | `99e9bdb` |
| 2026-12-14 | Unused `NavigationLoader` alias + empty `citedFontsHref` | Dead exports | Cleanup | typecheck | `142e286` |

## Candidates (not deleted — keep)

| Path | Status | Notes |
|------|--------|-------|
| Neon packages / `neon.ts` / `lib/db.ts` / `lib/source.ts` | Keep | Upcoming backend / fumadocs loader |
| `fumadocs-ui`, blog MDX, `mdx-components.tsx` | Keep | Content pipeline / conventions |
| Feature kit `index.ts` barrels | Keep | Public kit surfaces |
| `prettier-plugin-tailwindcss`, Tailwind CSS packages | Keep | CSS/`@import` / Prettier (Knip false positives) |
| Dual `compare-slider` demos | Keep | Intentionally different wrappers/defaults |
| Meeting-notes `pages/` vs `landing/` | Keep | Product index vs marketing landing |
| Inference nested `#141414` / `#171717` artwork surfaces | Keep | Kit mock UI; not token drop-ins |
| Dual `Logo` (nav wordmark vs footer image) | Keep | Different marks; do not merge without design intent |
| Uncertain unused deps | Hold | Re-verify before next uninstall wave |

## Rules

1. Search static + dynamic + string + public URL + config + tests.
2. Small batches; restore immediately on regression.
3. Never delete solely on filename/age or Knip alone.

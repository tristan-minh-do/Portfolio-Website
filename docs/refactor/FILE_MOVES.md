# File Moves

Log every move after it happens.

| Date | From | To | Reason | References updated | Verification | Git checkpoint |
|------|------|----|--------|--------------------|--------------|----------------|
| 2026-12-14 | `src/components/ui/hooks/use-outside-click.tsx` | `src/hooks/use-outside-click.tsx` | Shared hook belongs in `hooks/`, not under UI effects | `apple-cards-carousel.tsx` | typecheck+lint | b6b3e40 |
| 2026-12-14 | `src/lib/useCalEmbed.ts` | `src/hooks/use-cal-embed.ts` | React hook misplaced under `lib/` | `sections/cta/cta.tsx` | typecheck+lint+smoke | a513ff9 |
| 2026-12-14 | `src/lib/use-typewriter.ts` | `src/hooks/use-typewriter.ts` | React hook misplaced under `lib/` | notus skeletons | typecheck+lint+smoke | a513ff9 |
| 2026-12-14 | `features/agency/ui/page-header.tsx` | `ui/primitives/page-header.tsx` | Shared deco header used by ui/sections/features — fix `ui→features` boundary | not-found, carousel, meeting-notes, agency barrel re-export | typecheck+lint+smoke | 9bd3c44 |
| 2026-12-14 | `features/agency/ui/container.tsx` | `ui/primitives/container.tsx` | Shared width shell used by layout footer + agency | footer direct import; agency barrel re-export | typecheck+lint+build+e2e | 7c99d86 |
| 2026-12-14 | `features/agency/ui/logo.tsx` | `layout/site-logo.tsx` | Site image logo only used by footer; not nav wordmark | footer; agency barrel re-export | typecheck+lint+build+e2e | 7c99d86 |
| 2026-12-14 | `features/agency/icons/general/social.tsx` | `ui/icons/social.tsx` | Footer + about social SVGs are shared chrome | footer; agency icons barrel | typecheck+lint+build+e2e | 7c99d86 |

## Rules

1. Inspect importers/exports/dynamic imports/CSS/assets/tests before moving.
2. Prefer `git mv` for tracked files.
3. Update imports in the same batch.
4. Do not continue while new errors remain.
5. Record the commit SHA after verification.

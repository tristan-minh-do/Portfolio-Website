# Accessibility notes (non-visual)

Audit notes for Phase 12. Visual redesign deferred.

## Verified improvements

| Item | Evidence |
|------|----------|
| Skip link (focus-only) | `src/app/layout.tsx` → `#top` |
| Primary nav landmark name | `NavBar` / `NavBarAlt` `aria-label="Primary"` |
| Footer landmark name | `Footer` `aria-label="Site footer"` |
| Page `<main id="top">` | Home + major feature/section shells |
| Contact labels | `htmlFor` + labels on name/email/company/**message** |
| Auth login labels | Radix `Label` + `htmlFor` on name/email/password fields |
| Navbar semantics | `motion.nav` wrappers |

## Intentional / deferred

| Item | Notes |
|------|-------|
| Reduced motion | Production motion kept; Vortex/AnimatedBeam/StickyScroll freeze under `prefers-reduced-motion` (a11y + spot-check) |
| Mobile nav captions | `NavCaption` / `type-nav-caption` — no glimmer/pill (verified in browser) |
| Color contrast | Do not restyle without separate review |
| Kit footers | Distinct product footers — do not merge for landmark purity alone |
| Form submit behavior | Auth/contact preventDefault demos; no real submissions in tests |

## Mobile menu (updated)

| Item | Status |
|------|--------|
| Open/close as real `<button>`s with labels | Done |
| `role="dialog"` + `aria-modal` | Done |
| Escape closes menu | Done |
| Nav entrance no longer SSR-stuck off-screen | Done (`PrimaryNavShell` mount-then-motion) |
| E2E: open dialog + Escape + skip link | `tests/e2e/nav-a11y.spec.ts` |
| Focus trap / restore focus on close | Deferred (avoid behavior churn) |

## Product modals (Marquee)

| Item | Status |
|------|--------|
| Radix Dialog focus trap + restore | Already present (`features/product/components/modals.tsx`) |
| `Dialog.Title` (sr-only) + Close label | Done |
| Auth email `aria-label` / invalid / live errors | Done |

## Next checks

1. Decorative images already `alt=""` where appropriate — spot-check hero media
2. Expand mobile-nav focus trap only if keyboard testing shows Escape is insufficient

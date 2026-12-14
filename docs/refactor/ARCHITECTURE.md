# Architecture

Living document. **Current** = as of `5a8aba2`. **Proposed** evolves after Phase 3; large moves require plan updates first.

## Current architecture

### Principles already in use

1. **Thin routes** — `src/app/**/page.tsx` mostly re-exports feature page components.
2. **Feature kits** — Aceternity/product templates live under `src/components/features/<kit>/`.
3. **Shared chrome** — `src/components/layout/` (navbar, footer, sidebar).
4. **Shared sections** — reusable marketing blocks in `src/components/sections/`.
5. **UI layers** — `primitives` / `effects` / `animation` / `feedback` / `data-display`.
6. **Design tokens** — `globals.css` is the CSS variable + typography source of truth; `src/theme.ts` exposes kit class strings safe for server components.

### Folder responsibilities (current)

| Path | Role |
|------|------|
| `src/app/` | Routing, metadata, loading, not-found, `globals.css` |
| `src/components/layout/` | Site shell |
| `src/components/sections/` | Cross-page sections (hero variants, forms, CTAs, demos) |
| `src/components/ui/` | Reusable primitives and effects |
| `src/components/features/` | Kit-scoped pages and kit-private UI |
| `src/components/charts/` | Chart widgets |
| `src/lib/` | Shared utilities (`cn`, `seo`, `links`, db/source) — **not** React hooks |
| `src/hooks/` | Shared React hooks (`useOutsideClick`, `useCalEmbed`, `useTypewriter`) |
| `src/content/` | MDX / content collections |
| `public/` | Static assets |
| `src/theme.ts` | Server-safe theme class exports |

### Client / server

- Default App Router server components for route shells.
- Heavy interactive UI is client (`"use client"` ~207 files) — **do not mass-convert** without proving SSR safety.
- Theme kits that use hooks stay client; `theme.ts` duplicates class strings for layout.

### Import conventions (current)

- Prefer `@/src/...` for cross-boundary imports.
- Colocated relatives for private kit files.
- Avoid new barrel files that pull client modules into server graphs.

## Proposed architecture (Phase 3 draft — not yet enforced)

Keep **`src/`** in place (already present; moving out of `src/` or deep re-rooting is unnecessary risk).

Target clarity (adapt, do not create empty folders):

```
src/
  app/                 # unchanged role
  components/
    layout/
    sections/
    ui/                # primitives + effects + animation (current split OK)
    features/          # only when a kit has enough surface
  hooks/               # shared React hooks only (kit-private hooks stay in features)
  lib/
  content/             # data-like content stays here
docs/refactor/
tests/                 # e2e + visual (to be added)
```

**Do not** invent `miscellaneous/`, `helpers2/`, or parallel design systems.

### Where new work goes

| New thing | Location |
|-----------|----------|
| Site-wide chrome | `components/layout/` |
| Portfolio section reused on multiple routes | `components/sections/` |
| Primitive / effect | `components/ui/...` |
| Kit-only page | `components/features/<kit>/` |
| Route | `app/<route>/page.tsx` thin wrapper |
| Tokens / type utilities | `app/globals.css` first |
| Shared pure helpers | `lib/` |

## Dependency boundaries (intended)

```
app → features | sections | layout | theme | lib
features → ui | lib | theme | (other features only if unavoidable)
sections → ui | lib | theme
layout → ui | lib | theme
ui → lib (not features)
```

### Boundary fixes

| Violation | Resolution |
|-----------|------------|
| `ui/feedback` → `features/agency` for `PageHeader` | Moved to `ui/primitives/page-header`; agency barrel re-exports |
| `layout/footer` → agency for `Container` | Moved to `ui/primitives/container`; agency barrel re-exports |
| `layout/footer` → agency for Logo / social icons | Moved to `layout/site-logo` + `ui/icons/social`; agency barrels re-export |

Remaining soft coupling (intentional):
- `sections/forms` → agency `Button` for Cal.com schedule CTA (kit-styled embed trigger)
- `layout/sidebar` → meeting-notes `Devices` demo on `/miscellaneous` collection page

## Extending safely

1. Match existing visual tokens (`type-*`, CSS vars).
2. Prefer composing existing `BorderBeam`, `PillButton`, effects over new variants.
3. Preserve Motion contracts (parent positioning, AnimatePresence, reduced motion).
4. Add Playwright coverage for new interactive routes when baseline exists.

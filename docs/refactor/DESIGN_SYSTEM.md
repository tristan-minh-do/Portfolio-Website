# Design System

Source of truth: `src/app/globals.css` (plus kit class strings in `src/theme.ts` for server-safe composition).

## Colors

CSS variables on `:root` / `.dark` include background, foreground, surface, card, primary, muted, accent, brand, ink/paper kit tokens, and type colors (`--type-heading`, `--type-body`, `--type-muted`).

Do not invent parallel palettes. Product kits may add local CSS vars for artwork (e.g. inference brand) — documented as intentional exceptions in `globals.css`.

## Typography

Prefer utilities:

- `type-h1`, `type-h2`, `type-h3`, …
- `type-p`, `type-card`, `type-caption`, `type-subcaption`, `type-nav`, `type-deco`
- Page watermarks: `text-page-header` / `-md` / `-lg` (decorative; intentionally huge)

Underlying reading-scale tokens in `globals.css` `@theme` / CSS vars:

| Token | Approx size |
|-------|-------------|
| `--text-display` / page-title / section-title | 1.5rem |
| `--text-subsection` | 1.125rem |
| `--text-body` | 1rem |
| `--text-body-lg` | 1.125rem |
| `--text-small` | 0.875rem |
| `--text-label` | 0.75rem |
| `--text-page-header*` | 100–280px (decorative only) |

Fonts loaded in `src/app/layout.tsx`: Inter (`--font-inter`), Geist Mono, DM Mono. Source Serif 4 is product-kit editorial mock UI only.

## Motion

- Library: `motion` (Motion/Framer successor)
- Shared ease example: `citedEaseOut` in `src/theme.ts`
- Respect `useReducedMotion` (404, page loader, orbit CTA, etc.)
- Do not strip Aceternity effects for Lighthouse score

## Components

- Primitives: `src/components/ui/primitives` (e.g. `PillButton`)
- Effects: `src/components/ui/effects` (BorderBeam, Spotlight, ripple, …)
- Class merge: only `cn` from `src/lib/utils.ts`

## Adding styles safely

1. Reuse an existing `type-*` or CSS variable when equivalent.
2. Arbitrary Tailwind values OK when intentional and distinct.
3. Compare computed styles / baselines after HIGH-risk CSS edits.

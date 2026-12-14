# Portfolio (Next.js + Aceternity)

Personal portfolio assembled from Aceternity UI kits and custom work. **Visual appearance is the source of truth** — architectural cleanup must not redesign the site.

## Stack

- Next.js 16 (App Router) · React 19 · TypeScript
- Tailwind CSS v4 · `src/app/globals.css` design tokens
- Motion · next-themes · fumadocs (content) · Neon-ready backend packages

## Develop

```bash
npm install
npm run dev
```

## Quality gates

```bash
npm run lint
npm run typecheck
npm run build
npm run test:e2e          # Playwright smoke + nav/functional (reuse :3000)
npm run test:baselines    # Full-page visual baselines → docs/refactor/baselines/original
npm run test:baselines:dark
npm run knip
```

## Architecture

Application code lives under `src/`:

- `app/` — routes, layout, `globals.css`
- `components/layout` — site chrome
- `components/sections` — shared marketing sections
- `components/ui` — primitives, effects, animation
- `components/features` — product kits (agency, product, inference, …)
- `hooks/` — shared React hooks
- `lib/` — utilities (`cn`, seo, links) — not hooks
- `theme.ts` — server-safe kit theme class strings

## Refactor program

Active behavior-preserving refactor documentation:

**[docs/refactor/PROGRESS.md](docs/refactor/PROGRESS.md)** — status, recovery SHA, next actions  
Also: `PROJECT_AUDIT.md`, `ARCHITECTURE.md`, `TESTING.md`, `DELETION_LOG.md`, `DESIGN_SYSTEM.md`

Branch: `portfolio-refactor` (do not force-push; do not commit `.env*`).

## License / attribution

Aceternity UI Pro templates and third-party assets retain their original licenses and attribution requirements.

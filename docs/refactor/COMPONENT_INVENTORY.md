# Component Inventory

Living inventory. Aceternity-derived pieces are marked. Expand as refactors touch files.

## Shared hooks (`src/hooks`)

| Hook | Path | Consumers |
|------|------|-----------|
| `useOutsideClick` | `hooks/use-outside-click.tsx` | Apple cards carousel |
| `useCalEmbed` | `hooks/use-cal-embed.ts` | Home CTA Cal.com |
| `useTypewriter` | `hooks/use-typewriter.ts` | Notus agentic skeletons |

Kit-private hooks stay under `features/*/hooks` (e.g. `useSafeReducedMotion`, `useLiveSeries`).

## Layout

| Component | Path | Purpose | Consumers | Notes |
|-----------|------|---------|-----------|-------|
| Footer | `components/layout/footer.tsx` | Site footer + Contact me BorderBeam | Most portfolio pages | Distinct from kit footers; `aria-label` |
| Navbar | `components/layout/navbar/*` | Primary nav | Root chrome | `aria-label="Primary"`; mobile dialog + Escape |
| Sidebar | `components/layout/sidebar.tsx` | Secondary nav patterns | `/miscellaneous` | |

## Kit footers (do not merge without visual proof)

| Component | Path | Purpose |
|-----------|------|---------|
| Inference Footer | `features/inference/pages/footer.tsx` | Kestrel product footer |
| Meeting Notes Footer | `features/meeting-notes/landing/pages/footer.tsx` | Parley landing footer |

## UI effects (Aceternity / custom)

| Component | Path | Aceternity? | Constraints |
|-----------|------|-------------|-------------|
| BackgroundRippleEffect | `ui/effects/background-ripple-effect.tsx` | Yes | Parent sizing; `fillContainer`; dark class for chrome |
| BorderBeam | `ui/effects/border-beam.tsx` | Custom/Motion | Client; reduced motion |
| Spotlight | `ui/effects/spotlight-new.tsx` | Yes | Absolute parent; sizing props |
| NoiseBackgroundDemo | `ui/effects/noise-background.tsx` | Yes | CTA chip |
| Lamp / Vortex / Aurora / Mesh / LiquidGlass / Stars / ShootingStars / 3D Marquee / Gemini / Ripple | `ui/effects/*` | Mostly yes | Preserve DOM contracts |

## UI primitives

| Component | Path | Purpose |
|-----------|------|---------|
| PillButton | `ui/primitives/pill-button.tsx` | Shared CTA pill + glow tones |
| Card | `ui/primitives/card.tsx` | shadcn-style card |

## Animation / feedback

| Component | Path | Purpose |
|-----------|------|---------|
| PageLoaderProvider / RouteReady | `ui/animation/page-loader.tsx` | Route transition loader |
| Text blur-fade | `ui/animation/text-animation-blur-fade-in.tsx` | Hero text |
| NotFoundPage | `ui/feedback/not-found-page.tsx` | Full-viewport 404 |

## Feature kits

| Kit | Path | Role | Entry pages |
|-----|------|------|-------------|
| agency | `features/agency` | Home, projects listing chrome | `HomePage` |
| product | `features/product` | Marquee / Dandelion | `DandelionPage` |
| inference | `features/inference` | Blender plugin / Kestrel | `BlenderPluginPage` (+ kit footer) |
| agenforce | `features/agenforce` | VibeData beams/compare | `VibeDataPage` |
| ai-visibility | `features/ai-visibility` | Work / DevAI | `WorkPage`, `DevAIPage` |
| documents | `features/documents` | WebDev / Pulse docs | `WebDevPage`, `ProductDesDocumentPage` |
| meeting-notes | `features/meeting-notes` | ProductDes index + Parley landing | `ProductDesIndexPage`, `MeetingNotesLandingPage` |
| notus | `features/notus` | Shared kit primitives used inside Dandelion | — |

## Sections

Reusable marketing blocks under `components/sections/{content,cta,demos,features,forms,hero}`. Prefer importing these over copying into kits when behavior matches.

| Area | Barrel | Notable exports in use |
|------|--------|------------------------|
| cta | `sections/cta` | `CTA`, `WaitlistCTA`, masonry/right-gradient CTAs |
| content | `sections/content` | `useGenerateReveal`, `VisionPage`, `BlogContentWithToc`, carousel |
| demos | `sections/demos` | `DesignerPage`, FAQ, logos, gallery `CompareSliderDemo` |
| features | `sections/features` | sticky/stacked/bento pieces, `FeyCards`, `FolderIllustration`, `cards`/`Card` |
| forms | `sections/forms` | `AuthPage`, `ContactPage`, `PricingWithSwitch` |
| hero | `sections/hero` | `HeroWithGeneratedPrompt`, `HeroSectionWithHub` |

### Intentional dual CompareSlider demos

| Path | Used by | Notes |
|------|---------|-------|
| `sections/demos/compare-slider.tsx` | Vision fullscreen carousel | Absolute/container-sized demo wrapper |
| `ui/data-display/compare-slider.tsx` | VibeData page | Full-width section wrapper; different bend/blur defaults |

Do **not** merge without proving visual parity — hashes differ by design.

---

Update this table when moving or consolidating components; see `FILE_MOVES.md`.
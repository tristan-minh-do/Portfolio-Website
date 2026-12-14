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
| NoiseBackground | `ui/effects/noise-background.tsx` | Yes | CTA chip |
| 3D Marquee | `ui/effects/3d-marquee.tsx` | Yes | Auth / login backdrop |
| AuroraBackground | `ui/effects/aurora-background.tsx` | Yes | Full-bleed atmospheric |
| GoogleGeminiEffect | `ui/effects/google-gemini-effect.tsx` | Yes | Scroll-linked SVG |
| Lamp | `ui/effects/lamp.tsx` | Yes | Heading glow parent |
| LiquidGlass | `ui/effects/liquid-glass.tsx` | Yes | Filter/SVG contracts |
| MeshGradient | `ui/effects/mesh-gradient.tsx` | Yes | Forms / auth |
| Ripple | `ui/effects/ripple.tsx` | Yes | Nested motion |
| ShootingStars / StarsBackground | `ui/effects/shooting-stars.tsx`, `stars-background.tsx` | Yes | Pair often |
| Vortex | `ui/effects/vortex.tsx` | Yes | Canvas; preserve parent size |

## UI primitives

| Component | Path | Purpose | Notes |
|-----------|------|---------|-------|
| PillButton | `ui/primitives/pill-button.tsx` | Shared CTA pill + glow tones | Light/dark shadow CSS vars |
| Button | `ui/primitives/button.tsx` | Base button | shadcn-style |
| Card | `ui/primitives/card.tsx` | Card shell | |
| CarouselNav | `ui/primitives/carousel-nav.tsx` | Prev/next controls | |
| Chart | `ui/primitives/chart.tsx` | Recharts wrappers | Used by `components/charts/*` |
| GooeyInput | `ui/primitives/gooey-input.tsx` | Auth inputs | Fluid expand |
| Notch | `ui/primitives/notch.tsx` | Decorative notch | |
| Typography helpers | `ui/primitives/typography.tsx` | `projectIndexType` etc. | Class strings, not CSS rewrite |
| PageHeader | `ui/primitives/page-header.tsx` | Decorative watermark heading | Shared; agency barrel re-exports |
| Container | `ui/primitives/container.tsx` | Max-width page shell | Footer + agency pages |
| Site Logo (image) | `layout/site-logo.tsx` | Light/dark `/logo*.webp` mark | Footer; agency barrel re-exports |
| Social icons | `ui/icons/social.tsx` | Copyright + X/LinkedIn/Instagram SVGs | Footer + agency about |
| NavCaption | `layout/navbar/nav-caption.tsx` | Mobile nav muted labels (`type-nav-caption`) | MobileNavMenu; no glitter/pill |

## UI data-display

| Component | Path | Purpose |
|-----------|------|---------|
| CompareSlider (gallery) | `ui/data-display/compare-slider.tsx` | VibeData full-width compare |
| Globe / GlyphMatrix / IconCloud | `ui/data-display/*` | Decorative data viz |
| HeroParallax | `ui/data-display/hero-parallax.tsx` | Multi-row parallax |
| ImagesBadge | `ui/data-display/images-badge.tsx` | Avatar stack |
| MacbookScroll | `ui/data-display/macbook-scroll.tsx` | Scroll laptop mock |
| Terminal | `ui/data-display/terminal.tsx` | Terminal chrome |
| Timeline / TimelineHorizontal | `ui/data-display/timeline*.tsx` | Timeline layouts |

## Charts (`components/charts`)

| Component | Path | Consumers |
|-----------|------|-----------|
| ChartBarStacked | `charts/bar-chart-mixed.tsx` | ai-visibility features |
| ChartRadarDots | `charts/radar-chart.tsx` | ai-visibility features |
| ChartPieInteractive | `charts/pie-graph.tsx` | ai-visibility features |

Stay under `components/charts` (not empty-move into ui) unless a clear shared need appears.

## Animation / feedback

| Component | Path | Purpose |
|-----------|------|---------|
| PageLoaderProvider / RouteReady | `ui/animation/page-loader.tsx` | Route transition loader |
| Text blur-fade | `ui/animation/text-animation-blur-fade-in.tsx` | Hero / form titles |
| AppleCardsCarousel | `ui/animation/apple-cards-carousel.tsx` | Expandable cards + outside click |
| ContainerScroll | `ui/animation/container-scroll-animation.tsx` | Scroll scale card |
| StickyScrollReveal | `ui/animation/sticky-scroll-reveal.tsx` | Sticky content panes |
| AnimatedBeam kit | `ui/animation/animated-beam/*` | Beams / icons / demos |
| AnimatedTestimonials | `ui/animation/animated-testimonials.tsx` | Testimonial carousel |
| ContainerTextFlip / LayoutTextFlip | `ui/animation/*-text-flip.tsx` | Word flip |
| CanvasText / EncryptedText / DiaTextReveal | `ui/animation/*` | Specialty text FX |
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
| meeting-notes | `features/meeting-notes` | ProductDes index + Parley landing | `ProductDesIndexPage`, `MeetingNotesLandingPage` — dual `pages/` vs `landing/` trees are intentional product vs marketing surfaces; do not merge blindly |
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
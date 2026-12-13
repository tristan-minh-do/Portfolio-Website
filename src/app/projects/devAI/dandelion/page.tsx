/**
 * /projects/devAI/dandelion — product + Notus sections.
 */

import { cn } from "@/src/lib/utils";

import { Fonts, TOKENS } from "@/src/components/templates/ai-visibility/ui";
import { NavBarAlt } from "@/src/components/templates/saas/navbar";
import { Footer } from "@/src/components/templates/agency/footer";
import { Hero } from "@/src/components/templates/product/hero";
import { Column, GuideRule } from "@/src/components/templates/product/ui";
import { Features } from "@/src/components/templates/product/features";
import { DivideX } from "@/src/components/templates/notus/divide";
import { HowItWorks } from "@/src/components/templates/notus/how-it-works";
import { AgenticIntelligence } from "@/src/components/templates/notus/agentic-intelligence";
import { Benefits } from "@/src/components/templates/notus/benefits";
import { notusTheme } from "@/src/components/templates/notus/theme";
import FeyCards from "@/src/components/blocks/features/fey-cards";
import CTAWithMasonryImages from "@/src/components/blocks/cta/cta-with-masonry-images";
import CTAWithRightGradientAndAnimation from "@/src/components/blocks/cta/cta-with-right-gradient-and-animation";
import HeroScrollDemo from "@/src/components/blocks/hero/container-scroll-animation-demo";

// Same ink, body, and muted colors as the about/work page. Written here so a
// server page can use them; the shared THEME export lives in a client module.
const PAGE_THEME = [
  "[--paper:#ffffff] [--card:#ffffff] [--panel:#f4f4f4] [--ink:#111111] [--body:#3a3a3a] [--muted:#6b6b6b]",
  "[--line:#e5e5e5] [--bar:#ececec] [--on-ink:#ffffff]",
  "[--page:#fcfcfc] [--surface:#ffffff] [--surface-2:#f6f6f7] [--surface-3:#f2f2f3] [--brand-ink:#d9480f]",
  "dark:[--paper:#0a0a0a] dark:[--card:#1a1a1a] dark:[--panel:#131313] dark:[--ink:#ededed] dark:[--body:#c9c9c9]",
  "dark:[--muted:#9a9a9a] dark:[--line:rgb(255_255_255/0.09)] dark:[--bar:#2a2a2a] dark:[--on-ink:#0a0a0a]",
  "dark:[--page:#0b0b0c] dark:[--surface:#161618] dark:[--surface-2:#101012] dark:[--surface-3:#222225] dark:[--brand-ink:#ff8a5c]",
].join(" ");

// The hero's orange frames, the v4.0 chip, and the "Button / primary" tag read --brand.
const HERO_TOKENS = {
  "--brand": "#ff5b1f",
  "--serif": '"Source Serif 4", Georgia, serif',
  "--mono": '"Geist Mono", ui-monospace, SFMono-Regular, Menlo, monospace',
} as const;

export default function DandelionPage() {
  return (
    <div
      style={{ ...TOKENS, ...HERO_TOKENS }}
      className={cn(PAGE_THEME, "min-h-dvh w-full overflow-x-visible bg-background text-(--ink) antialiased scheme-light selection:bg-(--ink)/10 dark:scheme-dark")}
    >
      <Fonts />
      <NavBarAlt />

      {/* Hero + rail mask */}
      <div className="relative">
        <Column
          className="pt-20"
          railsClassName="[mask-image:linear-gradient(to_bottom,transparent_0,transparent_5rem,black_11rem)] [-webkit-mask-image:linear-gradient(to_bottom,transparent_0,transparent_5rem,black_11rem)]"
        >
          <Hero />
          <GuideRule />
        </Column>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-44 backdrop-blur-md [mask-image:linear-gradient(to_bottom,black,transparent)] [-webkit-mask-image:linear-gradient(to_bottom,black,transparent)]"
        />
      </div>

      {/* Feature cards */}
      <div className="relative z-20 overflow-hidden rounded-4xl">
        <FeyCards />
      </div>
      <Column>
        <GuideRule />
        <Features />
        <GuideRule />
      </Column>

      {/* Notus band — DivideX is full-bleed; inner sections match Column max-w-6xl */}
      <div className={cn(notusTheme, "relative overflow-x-visible")}>
        <DivideX />
        <div className="mx-auto max-w-6xl">
          <HowItWorks />
        </div>
        <DivideX />
        <CTAWithRightGradientAndAnimation />
        <DivideX />
        <div className="mx-auto max-w-6xl">
          <AgenticIntelligence />
        </div>
        <DivideX />
        <HeroScrollDemo />
        <div className="mx-auto max-w-6xl">
          <Benefits />
        </div>
        <DivideX />
      </div>

      <CTAWithMasonryImages />
      <Footer />
    </div>
  );
}

"use client";

import { cn } from "@/src/lib/utils";

import { Column, GuideRule } from "@/src/components/features/product/ui";
import {
  citedTheme,
  citedTokens as TOKENS,
  productFontMono,
  productFontSerif,
  productSurfaceTheme } from "@/src/theme";
import { Fonts } from "@/src/components/features/ai-visibility/ui";
import { NavBarAlt } from "@/src/components/layout/navbar";
import { Footer } from "@/src/components/layout/footer";
import { DivideX, notusTheme } from "@/src/components/features/notus/ui";
import { HowItWorks, AgenticIntelligence, Benefits } from "@/src/components/features/notus/pages";
import { FeyCards } from "@/src/components/sections/features";
import { CTAWithMasonryImages, CTAWithRightGradientAndAnimation } from "@/src/components/sections/cta";
import HeroScrollDemo from "@/src/components/ui/animation/container-scroll-animation";

const HERO_TOKENS = {
  "--brand": "#1a5cff",
  "--brand-ink": "#1a5cff",
  "--serif": productFontSerif,
  "--mono": productFontMono,
} as const;
import { RouteReady } from "@/src/components/ui/animation/page-loader";
import { Hero } from "./hero";
import { Features } from "./features";

export function DandelionPage() {
  return (
    <div
      style={{ ...TOKENS, ...HERO_TOKENS }}
      className={cn(citedTheme, productSurfaceTheme, "min-h-dvh w-full overflow-x-visible bg-background text-(--ink) antialiased scheme-light selection:bg-(--ink)/10 dark:scheme-dark")}
    >
      <Fonts />
      <NavBarAlt />

      <main id="top">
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
      </main>
      <Footer />
      <RouteReady />
    </div>
  );
}

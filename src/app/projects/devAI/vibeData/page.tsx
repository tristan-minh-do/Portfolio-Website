/**
 * /projects/devAI/vibeData — Agenforce + beam / compare demos.
 */

import { cn } from "@/src/lib/utils";

import { Fonts, TOKENS } from "@/src/components/templates/ai-visibility/ui";
import { NavBarAlt } from "@/src/components/templates/saas/navbar";
import { Footer } from "@/src/components/templates/agency/footer";
import { Hero } from "@/src/components/templates/agenforce/hero";
import { FeaturesTertiary } from "@/src/components/templates/agenforce/features-tertiary";
import HeroSectionWithHub from "@/src/components/blocks/hero/hero-section-with-hub";
import StickyScrollRevealDemo from "@/src/components/blocks/demos/sticky-scroll-reveal-demo";
import { AnimatedBeamDemo } from "@/src/components/blocks/demos/animated-beam-demo";
import { AnimatedBeamMultipleOutputDemo } from "@/src/components/blocks/demos/animated-beam-multi";
import { AnimatedBeamDouble } from "@/src/components/blocks/demos/animated-beam-bi";
import { AnimatedBeamSingle } from "@/src/components/blocks/demos/animated-beam-one";
import CompareSliderDemo from "@/src/components/ui/compare-slider";
import PricingWithSwitch from "@/src/components/blocks/forms/pricing-with-switch";

// Same ink, body, and muted colors as the about/work page. Written here so a
// server page can use them; the shared THEME export lives in a client module.
const PAGE_THEME = [
  "[--paper:#ffffff] [--card:#ffffff] [--panel:#f4f4f4] [--ink:#111111] [--body:#3a3a3a] [--muted:#6b6b6b]",
  "[--line:#e5e5e5] [--bar:#ececec] [--on-ink:#ffffff]",
  "dark:[--paper:#0a0a0a] dark:[--card:#1a1a1a] dark:[--panel:#131313] dark:[--ink:#ededed] dark:[--body:#c9c9c9]",
  "dark:[--muted:#9a9a9a] dark:[--line:rgb(255_255_255/0.09)] dark:[--bar:#2a2a2a] dark:[--on-ink:#0a0a0a]",
].join(" ");

export default function VibeDataPage() {
  return (
    <div
      style={TOKENS}
      className={cn(PAGE_THEME, "min-h-dvh w-full bg-background text-(--ink) antialiased scheme-light selection:bg-(--ink)/10 dark:scheme-dark")}
    >
      <Fonts />
      <NavBarAlt />
      <Hero />
      <HeroSectionWithHub />
      <StickyScrollRevealDemo />

      {/* Research beams */}
      <div className="min-h-dvh max-h-100dvh w-full grid grid-rows-3 grid-cols-1 lg:grid-cols-2 lg:grid-rows-2 lg-px:40">
        <div className="lg:col-span-2 md:px-0  flex items-center flex-col justify-center md:mt-20 overflow-hidden" >
          <AnimatedBeamDemo classNames="md:scale-[1.4]"/>
          <h1 className="lg:pt-20 text-center text-2xl font-normal text-balance text-neutral-700 md:mt-0 md:text-4xl lg:text-5xl dark:text-neutral-300">Keep finished research</h1>
          <p className=" text-center text-base text-pretty text-(--muted) md:text-lg font-medium sm:leading-7">Keep finished research</p>
          <p className="mt-4 w-2/3 text-center text-[15px] leading-6 text-pretty text-(--muted) md:w-1/3 lg:w-1/4">Keep finished research helps you keep your research organized and easy to find. Keep your research organized and easy to find. Helps you keep your research organized and easy to find.</p>
        </div>
        <div className=" flex flex-col justify-start items-center pb-10">
          <AnimatedBeamMultipleOutputDemo />
          <p className="-mt-20 w-1/2 text-center text-[15px] leading-6 text-pretty text-(--muted)">Keep finished research helps you keep your research organized and easy to find. Keep your research organized and easy to find. Helps you keep your research organized and easy to find.</p>
        </div>
        <div className=" flex flex-col justify-center items-center">
          <AnimatedBeamDouble />
          <p className="w-1/2 text-center text-[15px] leading-6 text-pretty text-(--muted)">Keep finished research helps you keep your research organized and easy to find. Keep your research organized and easy to find. Helps you keep your research organized and easy to find.</p>
          <AnimatedBeamSingle />
        </div>
      </div>

      {/* Before / after */}
      <div className="relative flex flex-col items-center justify-items-center min-h-dvh lg:mt-20">
        <h2 className="px-5 pb-10 text-center text-2xl font-normal text-balance text-neutral-700 md:text-4xl lg:text-5xl dark:text-neutral-300">Comparing before and after states</h2>
        <CompareSliderDemo />
      </div>

      <FeaturesTertiary />
      <PricingWithSwitch />
      <Footer />
    </div>
  );
}

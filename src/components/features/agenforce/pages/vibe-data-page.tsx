"use client";
import React from "react";

import { cn } from "@/src/lib/utils";
import { citedTheme, citedTokens as TOKENS } from "@/src/theme";
import { Fonts } from "@/src/components/features/ai-visibility/ui";
import { NavBarAlt } from "@/src/components/layout/navbar";
import { Footer } from "@/src/components/layout/footer";
import { HeroSectionWithHub } from "@/src/components/sections/hero";
import StickyScrollRevealDemo from "@/src/components/ui/animation/sticky-scroll-reveal";
import {
  AnimatedBeamDemo,
  AnimatedBeamMultipleOutputDemo,
  AnimatedBeamDouble,
  AnimatedBeamSingle } from "@/src/components/ui/animation/animated-beam";
import CompareSliderDemo from "@/src/components/ui/data-display/compare-slider";
import { PricingWithSwitch } from "@/src/components/sections/forms";
import { Hero } from "./hero";
import { FeaturesTertiary } from "./features-tertiary";

export function VibeDataPage() {
  return (
    <div
      style={TOKENS}
      className={cn(citedTheme, "min-h-dvh w-full bg-background text-(--ink) antialiased scheme-light selection:bg-(--ink)/10 dark:scheme-dark")}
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
          <h1 className="lg:pt-20 text-center type-h2 md:mt-0">Keep finished research</h1>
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
        <h2 className="px-5 pb-10 text-center type-h2">Comparing before and after states</h2>
        <CompareSliderDemo />
      </div>

      <FeaturesTertiary />
      <PricingWithSwitch />
      <Footer />
    </div>
  );
}

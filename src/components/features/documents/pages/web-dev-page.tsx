"use client";
import React from "react";

import { cn } from "@/src/lib/utils";

import { citedTheme as THEME, citedTokens as TOKENS } from "@/src/theme";
import { NavBarAlt } from "@/src/components/layout/navbar";
import { Footer } from "@/src/components/layout/footer";
import HeroParallaxDemo from "@/src/components/ui/data-display/hero-parallax";
import MacbookScrollDemo from "@/src/components/ui/data-display/macbook-scroll";
import { FeatureSectionWithHorizontalSkeletons } from "@/src/components/sections/features";
import { RouteReady } from "@/src/components/ui/animation/page-loader";
import { ProjectDocuments } from "./project";

export function WebDevPage() {
  return (
    <div
      style={TOKENS}
      className={cn(THEME, "min-h-dvh w-full bg-background text-(--ink) antialiased scheme-light selection:bg-(--ink)/10 dark:scheme-dark")}
    >
      <NavBarAlt />
      <main id="top" className="overflow-x-clip">
        <HeroParallaxDemo />
        <MacbookScrollDemo classes="z-1" />
        <ProjectDocuments />
        <FeatureSectionWithHorizontalSkeletons />
      </main>
      <Footer />
      <RouteReady />
    </div>
  );
}

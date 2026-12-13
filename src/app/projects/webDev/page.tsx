"use client";

import { cn } from "@/src/lib/utils";
import { THEME, TOKENS } from "@/src/components/ai-visibility/ui";
import { NavBar, NavBarAlt } from "@/src/components/saas/navbar";
import { Footer } from "@/src/components/agency/footer";
import { ProjectDocuments } from "@/src/components/saas/project";
import CTAWithMasonryImages from "@/src/components/blocks/cta-with-features";
import MacbookScrollDemo from "@/src/components/blocks/macbook-scroll-demo";
import FeatureSectionWithHorizontalSkeletons from "@/src/components/blocks/feature-section-with-horizontal-skeletons";
import HeroParallaxDemo from "@/src/components/blocks/hero-parallax-demo";
import { Devices } from "@/src/components/meeting-notes/devices";


export default function WebDevPage() {
  return (
    <div
      style={TOKENS}
      className={cn(THEME, "min-h-dvh w-full bg-background text-(--ink) antialiased scheme-light selection:bg-(--ink)/10 dark:scheme-dark")}
    >
        <NavBarAlt />
        <HeroParallaxDemo /> 
        <MacbookScrollDemo classes="z-1"/>
        <ProjectDocuments />
        <FeatureSectionWithHorizontalSkeletons />

      <Footer />
    </div>
  );
}

/**
 * /projects/webDev — web development case studies.
 */

"use client";

import { cn } from "@/src/lib/utils";

import { THEME, TOKENS } from "@/src/components/templates/ai-visibility/ui";
import { NavBarAlt } from "@/src/components/templates/saas/navbar";
import { Footer } from "@/src/components/templates/agency/footer";
import { ProjectDocuments } from "@/src/components/templates/saas/project";
import HeroParallaxDemo from "@/src/components/blocks/hero/hero-parallax-demo";
import MacbookScrollDemo from "@/src/components/blocks/hero/macbook-scroll-demo";
import FeatureSectionWithHorizontalSkeletons from "@/src/components/blocks/features/feature-section-with-horizontal-skeletons";

export default function WebDevPage() {
  return (
    <div
      style={TOKENS}
      className={cn(THEME, "min-h-dvh w-full bg-background text-(--ink) antialiased scheme-light selection:bg-(--ink)/10 dark:scheme-dark")}
    >
      <NavBarAlt />
      <HeroParallaxDemo />
      <MacbookScrollDemo classes="z-1" />
      <ProjectDocuments />
      <FeatureSectionWithHorizontalSkeletons />
      <Footer />
    </div>
  );
}

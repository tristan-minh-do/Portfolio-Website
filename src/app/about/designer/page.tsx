/**
 * /about/designer — FAQ, timeline, and CTA.
 */

"use client";

import { useEffect } from "react";

import { cn } from "@/src/lib/utils";

import { THEME, TOKENS } from "@/src/components/templates/ai-visibility/ui";
import { NavBarAlt } from "@/src/components/templates/saas/navbar";
import { Footer } from "@/src/components/templates/agency/footer";
import { CTA } from "@/src/components/templates/saas/cta";
import FrequentlyAskedQuestionsAccordion from "@/src/components/blocks/demos/frequently-asked-questions-accordion";
import TimelineDemo from "@/src/components/blocks/demos/timeline-demo";

export default function DesignerPage() {
  useEffect(() => {
    console.log("CLIENT HYDRATION COMPLETE");
    document.documentElement.dataset.designerMounted = "true";
  }, []);

  return (
    <div
      style={TOKENS}
      className={cn(
        THEME,
        "min-h-dvh w-full bg-background text-(--ink) antialiased scheme-light selection:bg-(--ink)/10 dark:scheme-dark",
      )}
    >
      <NavBarAlt />
      <main id="top" className="overflow-x-clip">
        <div className="relative z-1">
          <FrequentlyAskedQuestionsAccordion />
        </div>
        <TimelineDemo />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

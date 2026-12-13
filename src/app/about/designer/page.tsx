"use client";

import { cn } from "@/src/lib/utils";
import FrequentlyAskedQuestionsAccordion from "@/src/components/blocks/frequently-asked-questions-accordion";
import TimelineDemo from "@/src/components/blocks/timeline-demo";
import { THEME, TOKENS } from "@/src/components/ai-visibility/ui";
import { NavBar, NavBarAlt } from "@/src/components/saas/navbar";
import { useEffect } from "react";
import {CTA} from "@/src/components/saas/cta";
import { Footer } from "@/src/components/agency/footer";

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

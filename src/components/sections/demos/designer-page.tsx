"use client";
import { useEffect } from "react";

import { cn } from "@/src/lib/utils";

import { citedTheme as THEME, citedTokens as TOKENS } from "@/src/theme";
import { NavBarAlt } from "@/src/components/layout/navbar";
import { Footer } from "@/src/components/layout/footer";
import { WaitlistCTA } from "@/src/components/sections/cta";
import TimelineDemo from "@/src/components/ui/data-display/timeline";
import { FrequentlyAskedQuestionsAccordion } from "./frequently-asked-questions-accordion";

export function DesignerPage() {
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
        <WaitlistCTA />
      </main>
      <Footer />
    </div>
  );
}

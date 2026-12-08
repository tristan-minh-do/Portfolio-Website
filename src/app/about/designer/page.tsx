"use client";

import { cn } from "@/src/lib/utils";
import FrequentlyAskedQuestionsAccordion from "@/src/components/_block/frequently-asked-questions-accordion";
import TimelineDemo from "@/src/components/_block/timeline-demo";
import { Navbar } from "@/src/components/ai-visibility-landing-page/navbar";
import { Fonts, THEME, TOKENS } from "@/src/components/ai-visibility-landing-page/ui";
import LiquidGlassDemo from "@/src/components/_block/liquid-glass-demo";
import AppleCardsCarouselDemo from "@/src/components/_block/apple-cards-carousel-demo";


export default function DesignerPage() {
  return (
    <div
      style={TOKENS}
      className={cn(
        THEME,
        "min-h-dvh w-full bg-(--paper) text-(--ink) antialiased scheme-light selection:bg-(--ink)/10 dark:scheme-dark",
      )}
    >
      <Fonts />
      <Navbar />
      <main id="top" className="overflow-x-clip">
        <div className="relative z-1">        
            <FrequentlyAskedQuestionsAccordion />
        </div>
        <TimelineDemo />
      </main>
    </div>
  );
}

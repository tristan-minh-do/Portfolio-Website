/**
 * /about/work — process, features, and timeline.
 */

"use client";

import { cn } from "@/src/lib/utils";

import { THEME, TOKENS } from "@/src/components/templates/ai-visibility/ui";
import { NavBar } from "@/src/components/templates/saas/navbar";
import { Footer } from "@/src/components/templates/agency/footer";
import { Features } from "@/src/components/templates/ai-visibility/features";
import { HowItWorks } from "@/src/components/templates/ai-visibility/how-it-works";
import { Ladder } from "@/src/components/templates/ai-visibility/ladder";
import GoogleGeminiEffectDemo from "@/src/components/blocks/hero/google-gemini-effect-demo";
import TimelineHorizontalDemo from "@/src/components/blocks/demos/timeline-horizontal-demo";

export default function WorkPage() {
  return (
    <div
      style={TOKENS}
      className={cn(THEME, "min-h-dvh w-full bg-background text-(--ink) antialiased scheme-light selection:bg-(--ink)/10 dark:scheme-dark")}
    >
      <main id="top" className="overflow-x-clip">
        <NavBar />
        <GoogleGeminiEffectDemo />
        <Features />
        <TimelineHorizontalDemo />
        <HowItWorks />
        <Ladder />
      </main>
      <Footer />
    </div>
  );
}

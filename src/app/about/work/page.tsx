"use client";

import { cn } from "@/src/lib/utils";
import { Features } from "@/src/components/ai-visibility-landing-page/features";
import { HowItWorks } from "@/src/components/ai-visibility-landing-page/how-it-works";
import { Ladder } from "@/src/components/ai-visibility-landing-page/ladder";
import { THEME, TOKENS } from "@/src/components/ai-visibility-landing-page/ui";
import { NavBar } from "@/src/components/ai_saas-starter-landing-page/navbar";
import GoogleGeminiEffectDemo from "@/src/components/_block/google-gemini-effect-demo";
import TimelineHorizontalDemo from "@/src/components/_block/timeline-horizontal-demo";
import { Footer } from "@/src/components/agency-template/footer";

export default function AiVisibilityLandingPage() {
  return (
    <div
      style={TOKENS}
      className={cn(THEME, "min-h-dvh w-full bg-(--paper) text-(--ink) antialiased scheme-light selection:bg-(--ink)/10 dark:scheme-dark")}
    >
      <main id="top" className="overflow-x-clip">
        <NavBar />
        <GoogleGeminiEffectDemo />
        <Features />
        <TimelineHorizontalDemo />
        <HowItWorks />
        <Ladder />
      </main>/
      <Footer />
    </div>
  );
}

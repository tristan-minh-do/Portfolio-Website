"use client";

import { cn } from "@/src/lib/utils";
import { Features } from "@/src/components/ai-visibility/features";
import { HowItWorks } from "@/src/components/ai-visibility/how-it-works";
import { Ladder } from "@/src/components/ai-visibility/ladder";
import { THEME, TOKENS } from "@/src/components/ai-visibility/ui";
import { NavBar } from "@/src/components/saas/navbar";
import GoogleGeminiEffectDemo from "@/src/components/blocks/google-gemini-effect-demo";
import TimelineHorizontalDemo from "@/src/components/blocks/timeline-horizontal-demo";
import { Footer } from "@/src/components/agency/footer";

export default function AiVisibilityLandingPage() {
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

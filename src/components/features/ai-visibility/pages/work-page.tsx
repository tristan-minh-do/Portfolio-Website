"use client";

import { cn } from "@/src/lib/utils";

import { citedTheme as THEME, citedTokens as TOKENS } from "@/src/theme";
import { NavBar } from "@/src/components/layout/navbar";
import { Footer } from "@/src/components/layout/footer";
import GoogleGeminiEffectDemo from "@/src/components/ui/effects/google-gemini-effect";
import TimelineHorizontalDemo from "@/src/components/ui/data-display/timeline-horizontal";

import { Features } from "./features";
import { HowItWorks } from "./how-it-works";
import { Ladder } from "./ladder";

export function WorkPage() {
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

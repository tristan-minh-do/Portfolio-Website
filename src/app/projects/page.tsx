"use client";

import { cn } from "@/src/lib/utils";
import { Answers } from "@/src/components/ai-visibility-landing-page/answers";
import { Cta, Footer } from "@/src/components/ai-visibility-landing-page/cta-footer";
import { Faq } from "@/src/components/ai-visibility-landing-page/faq";
import { Features } from "@/src/components/ai-visibility-landing-page/features";
import { Hero } from "@/src/components/ai-visibility-landing-page/hero";
import { HowItWorks } from "@/src/components/ai-visibility-landing-page/how-it-works";
import { Ladder } from "@/src/components/ai-visibility-landing-page/ladder";
import { Pricing } from "@/src/components/ai-visibility-landing-page/pricing";
import { Testimonials } from "@/src/components/ai-visibility-landing-page/testimonials";
import { Navbar } from "@/src/components/ai-visibility-landing-page/navbar";
import { Fonts, THEME, TOKENS } from "@/src/components/ai-visibility-landing-page/ui";

export default function AiVisibilityLandingPage() {
  return (
    <div
      style={TOKENS}
      className={cn(THEME, "min-h-dvh w-full bg-(--paper) text-(--ink) antialiased scheme-light selection:bg-(--ink)/10 dark:scheme-dark")}
    >
      <Fonts />
      <Navbar />
      <main id="top" className="overflow-x-clip">
        <Hero />
        <Answers />
        <Features />
        <HowItWorks />
        <Ladder />
        <Testimonials />
        <Pricing />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </div>
  );
}

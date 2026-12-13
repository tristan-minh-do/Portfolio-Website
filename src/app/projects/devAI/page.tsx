/**
 * /projects/devAI — AI product overview.
 */

"use client";

import { cn } from "@/src/lib/utils";

import { THEME, TOKENS } from "@/src/components/templates/ai-visibility/ui";
import { NavBar } from "@/src/components/templates/saas/navbar";
import { Footer } from "@/src/components/templates/agency/footer";
import { Testimonials } from "@/src/components/templates/ai-visibility/testimonials";
import { ProductPanel } from "@/src/components/templates/ai-visibility/product-panel";
import { Answers } from "@/src/components/templates/ai-visibility/answers";
import HeroWithGeneratedPrompt from "@/src/components/blocks/hero/hero-with-generated-prompt";

export default function DevAIPage() {
  return (
    <div
      style={TOKENS}
      className={cn(
        THEME,
        "min-h-dvh w-full overflow-x-clip overflow-y-visible bg-background text-(--ink) antialiased scheme-light selection:bg-(--ink)/10 dark:scheme-dark",
      )}
    >
      <NavBar />
      <HeroWithGeneratedPrompt />
      <Answers />
      <ProductPanel />
      <Testimonials />
      <Footer />
    </div>
  );
}

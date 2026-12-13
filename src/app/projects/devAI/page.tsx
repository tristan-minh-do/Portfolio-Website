"use client";

import { cn } from "@/src/lib/utils";
import { THEME, TOKENS } from "@/src/components/ai-visibility/ui";
import { NavBar } from "@/src/components/saas/navbar";
import { Footer } from "@/src/components/agency/footer";
import HeroWithGeneratedPrompt from "@/src/components/blocks/hero-with-generated-prompt";
import { Testimonials } from "@/src/components/ai-visibility/testimonials";
import { ProductPanel } from "@/src/components/ai-visibility/product-panel";
import { Answers } from "@/src/components/ai-visibility/answers";

export default function ProjectsPage() {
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

"use client";

import { cn } from "@/src/lib/utils";

import { citedTheme as THEME, citedTokens as TOKENS } from "@/src/theme";
import { NavBar } from "@/src/components/layout/navbar";
import { Footer } from "@/src/components/layout/footer";

import { HeroWithGeneratedPrompt } from "@/src/components/sections/hero";
import { RouteReady } from "@/src/components/ui/animation/page-loader";
import { ProductPanel } from "./product-panel";
import { Testimonials } from "./testimonials";
import { Answers } from "./answers";

export function DevAIPage() {
  return (
    <div
      style={TOKENS}
      className={cn(
        THEME,
        "min-h-dvh w-full overflow-x-clip overflow-y-visible bg-background text-(--ink) antialiased scheme-light selection:bg-(--ink)/10 dark:scheme-dark",
      )}
    >
      <NavBar />
      <main id="top" className="overflow-x-clip overflow-y-visible">
        <HeroWithGeneratedPrompt />
        <Answers />
        <ProductPanel />
        <Testimonials />
      </main>
      <Footer />
      <RouteReady />
    </div>
  );
}

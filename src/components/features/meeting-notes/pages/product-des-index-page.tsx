"use client";

import { cn } from "@/src/lib/utils";

import { citedTheme as THEME, parleyTheme as TOKENS } from "@/src/theme";
import { NavBarAlt } from "@/src/components/layout/navbar";
import { Footer } from "@/src/components/layout/footer";
import { Hero } from "./hero";

export function ProductDesIndexPage() {
  return (
    <div
      className={cn(THEME, TOKENS, "min-h-dvh w-full bg-background text-(--ink) antialiased scheme-light selection:bg-(--ink)/10 dark:scheme-dark")}
    >
      <NavBarAlt />
      <main id="top">
        <Hero />
      </main>
      <Footer />
    </div>
  );
}

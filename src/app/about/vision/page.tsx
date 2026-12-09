"use client";

import { cn } from "@/src/lib/utils";
import { THEME, TOKENS } from "@/src/components/ai-visibility-landing-page/ui";
import { NavBar, NavBarAlt } from "@/src/components/ai_saas-starter-landing-page/navbar";
import { FullscreenCarousel } from "@/src/components/_block/fullscreen-carousel";

export default function DesignerPage() {
  return (
    <div
      style={TOKENS}
      className={cn(
        THEME,
        "min-h-dvh w-full bg-(--paper) text-(--ink) antialiased scheme-light selection:bg-(--ink)/10 dark:scheme-dark",
      )}
    >
      <NavBar />
      <FullscreenCarousel />
    </div>
  );
}

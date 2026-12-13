"use client";

import { cn } from "@/src/lib/utils";
import { THEME, TOKENS } from "@/src/components/ai-visibility/ui";
import { NavBar, NavBarAlt } from "@/src/components/saas/navbar";
import { FullscreenCarousel } from "@/src/components/blocks/fullscreen-carousel";

export default function DesignerPage() {
  return (
    <div
      style={TOKENS}
      className={cn(
        THEME,
        "min-h-dvh w-full bg-(--paper) text-(--ink) antialiased scheme-light selection:bg-(--ink)/10 dark:scheme-dark",
      )}
    >
      <NavBarAlt />
      <FullscreenCarousel />
    </div>
  );
}

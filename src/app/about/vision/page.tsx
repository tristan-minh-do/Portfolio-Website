/**
 * /about/vision — fullscreen carousel.
 */

"use client";

import { cn } from "@/src/lib/utils";

import { THEME, TOKENS } from "@/src/components/templates/ai-visibility/ui";
import { NavBarAlt } from "@/src/components/templates/saas/navbar";
import { FullscreenCarousel } from "@/src/components/blocks/layout/fullscreen-carousel";

export default function VisionPage() {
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

"use client";
import React from "react";

import { cn } from "@/src/lib/utils";

import { citedTheme as THEME, citedTokens as TOKENS } from "@/src/theme";
import { NavBarAlt } from "@/src/components/layout/navbar";
import { FullscreenCarousel } from "./fullscreen-carousel";

export function VisionPage() {
  return (
    <div
      style={TOKENS}
      className={cn(
        THEME,
        "min-h-dvh w-full bg-(--paper) text-(--ink) antialiased scheme-light selection:bg-(--ink)/10 dark:scheme-dark",
      )}
    >
      <NavBarAlt />
      <main id="top">
        <FullscreenCarousel />
      </main>
    </div>
  );
}

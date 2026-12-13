"use client";

import { cn } from "@/src/lib/utils";

import React from "react";

import { citedTheme as THEME, citedTokens as TOKENS } from "@/src/theme";
import { NavBarAlt } from "@/src/components/layout/navbar";
import { Footer } from "@/src/components/layout/footer";

import { LoginFormWithGradient } from "./login-form-with-gradient";

export function AuthPage() {
  return (
    <div
      style={TOKENS}
      className={cn(THEME, "min-h-dvh w-full bg-background text-(--ink) antialiased scheme-light selection:bg-(--ink)/10 dark:scheme-dark")}
    >
      <main id="top" className="overflow-x-clip">
        <NavBarAlt />
        <LoginFormWithGradient />
      </main>
      <Footer />
    </div>
  );
}

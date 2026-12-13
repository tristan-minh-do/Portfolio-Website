/**
 * /auth — sign-in / sign-up form.
 */

"use client";

import { cn } from "@/src/lib/utils";

import { THEME, TOKENS } from "@/src/components/templates/ai-visibility/ui";
import { NavBarAlt } from "@/src/components/templates/saas/navbar";
import { Footer } from "@/src/components/templates/agency/footer";
import LoginFormWithGradient from "@/src/components/blocks/forms/login-form-with-gradient";

export default function AuthPage() {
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

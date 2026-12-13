"use client";

import { cn } from "@/src/lib/utils";
import { THEME, TOKENS } from "@/src/components/ai-visibility/ui";
import { NavBar, NavBarAlt } from "@/src/components/saas/navbar";


import { Footer } from "@/src/components/agency/footer";
import ContactFormGridWithDetails from "@/src/components/blocks/contact-form-grid-with-details";

export default function AiVisibilityLandingPage() {
  return (
    <div
      style={TOKENS}
      className={cn(THEME, "min-h-dvh w-full bg-background text-(--ink) antialiased scheme-light selection:bg-(--ink)/10 dark:scheme-dark")}
    >
      <main id="top" className="overflow-x-clip">
        <NavBarAlt />
        <ContactFormGridWithDetails />
        </main> 
      <Footer />
    </div>
  );
}

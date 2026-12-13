/**
 * /projects/productDes/rollWell — Roll Well product document.
 */

"use client";

import { cn } from "@/src/lib/utils";

import { THEME } from "@/src/components/templates/ai-visibility/ui";
import { NavBarAlt } from "@/src/components/templates/saas/navbar";
import { Footer } from "@/src/components/templates/agency/footer";
import { ProductDocuments } from "@/src/components/templates/saas/product";

const TOKENS = cn(
  "[--m-paper:#ffffff] [--m-panel:#f4f4f4] [--m-card:#ffffff] [--m-chip:#ebebeb] [--m-chip-hover:#e2e2e2]",
  "[--m-ink:#171717] [--m-muted:#646464] [--m-accent:#d9531f] [--m-glow:#f7e7de]",
  "[--m-line:oklch(0_0_0/0.08)] [--m-line-strong:oklch(0_0_0/0.16)]",
  "[--m-win:#ffffff] [--m-win-side:#fafafa] [--m-win-line:oklch(0_0_0/0.08)] [--m-footer:#111111]",
  "dark:[--m-paper:#0a0a0a] dark:[--m-panel:#171717] dark:[--m-card:#232323] dark:[--m-chip:#262626] dark:[--m-chip-hover:#303030]",
  "dark:[--m-ink:#ededed] dark:[--m-muted:#a1a1a1] dark:[--m-accent:#f0703d] dark:[--m-glow:#2b1d16]",
  "dark:[--m-line:oklch(1_0_0/0.08)] dark:[--m-line-strong:oklch(1_0_0/0.16)]",
  "dark:[--m-win:#161616] dark:[--m-win-side:#111111] dark:[--m-win-line:oklch(1_0_0/0.08)] dark:[--m-footer:#1a1a1a]",
);

export default function RollWellPage() {
  return (
    <div
      className={cn(THEME, TOKENS, "min-h-dvh w-full bg-background text-(--ink) antialiased scheme-light selection:bg-(--ink)/10 dark:scheme-dark")}
    >
      <NavBarAlt />
      <ProductDocuments project="rollWell" />
      <Footer />
    </div>
  );
}

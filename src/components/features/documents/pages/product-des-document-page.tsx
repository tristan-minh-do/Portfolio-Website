"use client";
import React from "react";

import { cn } from "@/src/lib/utils";

import { citedTheme as THEME, parleyTheme } from "@/src/theme";
import { NavBarAlt } from "@/src/components/layout/navbar";
import { Footer } from "@/src/components/layout/footer";
import { RouteReady } from "@/src/components/ui/animation/page-loader";

import { ProductDocuments, type ProjectId } from "./product";

export function ProductDesDocumentPage({ project }: { project: ProjectId }) {
  return (
    <div
      className={cn(THEME, parleyTheme, "min-h-dvh w-full bg-background text-(--ink) antialiased scheme-light selection:bg-(--ink)/10 dark:scheme-dark")}
    >
      <NavBarAlt />
      <main id="top">
        <ProductDocuments project={project} />
      </main>
      <Footer />
      <RouteReady />
    </div>
  );
}

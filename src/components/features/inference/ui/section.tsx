"use client";
import { IconAsterisk } from "@tabler/icons-react";
import type { ReactNode } from "react";
import { cn } from "@/src/lib/utils";
import { TOKENS } from "./data";

export function Section({
  id,
  labelledBy,
  className,
  children,
}: {
  id?: string;
  labelledBy?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      style={TOKENS}
      aria-labelledby={labelledBy}
      className={cn("scroll-mt-6 bg-(--ink) text-(--paper)", className)}
    >
      {children}
    </section>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="inline-flex items-center gap-2.5 text-sm font-medium text-(--brand)">
      <span className="grid size-6 place-items-center rounded-md bg-(--brand)/15">
        <IconAsterisk className="size-3.5" stroke={2} aria-hidden />
      </span>
      {children}
    </p>
  );
}

const FONTS_HREF =
  "https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;500;600&family=Inter:wght@400;500;600;700&display=swap";

export function Fonts() {
  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link rel="stylesheet" href={FONTS_HREF} precedence="default" />
    </>
  );
}

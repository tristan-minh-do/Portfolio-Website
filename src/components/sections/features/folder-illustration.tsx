"use client";
import { cn } from "@/src/lib/utils";
import React from "react";

export function FolderIllustration({
  label = "Document",
  children,
  className,
}: {
  label?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("mx-auto w-full px-4 py-10 md:px-8 lg:px-15 md:py-16", className)}>
      <div className="relative pt-20">
        <div
          className={cn(
            "absolute top-0 left-5 flex items-center rounded-t-3xl px-6 pt-4 pb-8",
            "bg-linear-to-b from-neutral-50 to-neutral-200 text-neutral-600",
            "shadow-[0px_1px_0px_0px_var(--color-neutral-100)_inset] ring-1 ring-black/5",
            "dark:from-neutral-700 dark:to-neutral-800 dark:text-neutral-300",
            "dark:shadow-[0px_1px_0px_0px_var(--color-neutral-600)_inset] dark:ring-white/10",
          )}
        >
          <span className="text-5xl leading-none font-medium tracking-tight">{label}</span>
        </div>

        <div
          className={cn(
            "relative rounded-3xl p-2.5 pb-4 sm:p-3 sm:pb-5",
            "bg-linear-to-b from-neutral-100 to-neutral-200",
            "shadow-[2px_0px_12px_0px_var(--color-neutral-100)_inset,-2px_0px_12px_0px_var(--color-neutral-100)_inset,0_18px_40px_-28px_rgba(0,0,0,0.45)]",
            "ring-1 ring-black/5",
            "dark:from-neutral-800 dark:to-neutral-900",
            "dark:shadow-[2px_0px_12px_0px_var(--color-neutral-700)_inset,-2px_0px_12px_0px_var(--color-neutral-700)_inset,0_18px_40px_-28px_rgba(0,0,0,0.7)]",
            "dark:ring-white/10",
          )}
        >
          <div
            aria-hidden
            className="pointer-events-none absolute top-1.5 right-1.5 bottom-3 left-5 rounded-3xl bg-neutral-50 ring-1 ring-black/5 dark:bg-neutral-800 dark:ring-white/10"
          />
          <div
            className={cn(
              "relative mt-2 mr-3 rounded-3xl bg-background",
              "shadow-sm ring-1 shadow-black/10 ring-black/10",
              "dark:shadow-white/5 dark:ring-white/10",
            )}
          >
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}

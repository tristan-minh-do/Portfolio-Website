"use client";
import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/src/lib/utils";
import { PRESS, PRESS_TRANSITION } from "./tokens";

export function Button({
  href,
  children,
  variant = "solid",
  size = "md",
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline" | "soft";
  size?: "sm" | "md";
  className?: string;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.a
      href={href}
      whileTap={shouldReduceMotion ? undefined : PRESS}
      transition={PRESS_TRANSITION}
      className={cn(
        "relative inline-flex items-center justify-center gap-1.5 rounded-full font-medium whitespace-nowrap",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--m-ink)",
        size === "md" &&
          "min-h-11 px-4 text-base sm:min-h-9 sm:px-3.5 sm:text-sm",
        size === "sm" &&
          "min-h-9 px-3.5 text-sm sm:min-h-8 sm:px-3 sm:text-[0.8125rem]",
        variant === "solid" &&
          "bg-(--m-ink) text-(--m-paper) hover:bg-(--m-ink)/88",
        variant === "outline" &&
          "text-(--m-ink) shadow-[inset_0_0_0_1px_var(--m-line-strong)] hover:bg-(--m-ink)/4",
        variant === "soft" &&
          "bg-(--m-chip) text-(--m-ink) hover:bg-(--m-chip-hover)",
        className,
      )}
    >
      {children}
      <span
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 size-[max(100%,2.75rem)] -translate-1/2 pointer-fine:hidden"
      />
    </motion.a>
  );
}

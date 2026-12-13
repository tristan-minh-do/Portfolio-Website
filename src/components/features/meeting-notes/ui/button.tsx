"use client";
import { motion } from "motion/react";
import type { ReactNode } from "react";
import { cn } from "@/src/lib/utils";
import { PRESS, PRESS_TRANSITION } from "./tokens";

export function Button({
  href,
  variant = "solid",
  children,
  className,
}: {
  href: string;
  variant?: "solid" | "outline";
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.a
      href={href}
      whileTap={PRESS}
      transition={PRESS_TRANSITION}
      className={cn(
        "inline-flex items-center justify-center rounded-full font-medium",
        variant === "outline"
          ? "min-h-9 px-3.5 text-sm text-(--m-ink) shadow-[0_0_0_1px_var(--m-line-strong)] sm:min-h-8 sm:px-3 sm:text-[0.8125rem]"
          : "min-h-11 bg-(--m-ink) px-4 text-base text-(--m-win) sm:min-h-9 sm:px-3.5 sm:text-sm",
        className,
      )}
    >
      {children}
    </motion.a>
  );
}

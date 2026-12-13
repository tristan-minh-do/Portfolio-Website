"use client";

import { cn } from "@/src/lib/utils";
import { motion } from "motion/react";
import type { ReactNode } from "react";

type Tone = "default" | "danger" | "success";

export function Card({
  title,
  subtitle,
  logo,
  cta,
  tone = "default",
  delay = 0,
  className,
}: {
  title: string;
  subtitle?: string;
  logo?: ReactNode;
  cta?: string;
  tone?: Tone;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay }}
      className={cn(
        "relative z-20 flex w-40 flex-col gap-2 rounded-xl border bg-white p-3 shadow-sm dark:bg-neutral-900",
        tone === "danger" && "border-red-200 dark:border-red-900/50",
        tone === "success" && "border-emerald-200 dark:border-emerald-900/50",
        tone === "default" && "border-neutral-200 dark:border-neutral-800",
        className,
      )}
    >
      <div className="flex items-center gap-2">
        <span className="flex size-7 items-center justify-center rounded-md bg-neutral-100 dark:bg-neutral-800">
          {logo}
        </span>
        <div className="min-w-0">
          <p className="truncate text-xs font-medium text-neutral-800 dark:text-neutral-100">
            {title}
          </p>
          {subtitle ? (
            <p className="truncate text-[10px] text-neutral-500">{subtitle}</p>
          ) : null}
        </div>
      </div>
      {cta ? (
        <span
          className={cn(
            "w-fit rounded-full px-2 py-0.5 text-[10px] font-medium",
            tone === "danger" && "bg-red-50 text-red-600 dark:bg-red-950/40 dark:text-red-400",
            tone === "success" &&
              "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400",
            tone === "default" &&
              "bg-neutral-100 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300",
          )}
        >
          {cta}
        </span>
      ) : null}
    </motion.div>
  );
}

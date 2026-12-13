"use client";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/src/lib/utils";

const MARK_BARS = [
  { x: 3, height: 7, duration: 2.8, delay: 0 },
  { x: 7.67, height: 15, duration: 3.4, delay: 0.5 },
  { x: 12.33, height: 10, duration: 3, delay: 1.1 },
  { x: 17, height: 5, duration: 3.8, delay: 0.3 },
];

export function LogoMark({ className }: { className?: string }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <svg
      viewBox="0 0 20 20"
      aria-hidden="true"
      className={cn("size-5 text-(--m-ink)", className)}
    >
      {MARK_BARS.map((bar) => (
        <motion.line
          key={bar.x}
          x1={bar.x}
          x2={bar.x}
          y1={10 - bar.height / 2}
          y2={10 + bar.height / 2}
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          style={{ originY: 0.5 }}
          animate={shouldReduceMotion ? undefined : { scaleY: [1, 0.45, 1] }}
          transition={{
            duration: bar.duration,
            delay: bar.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </svg>
  );
}

export function Wordmark({
  className,
  markClassName,
}: {
  className?: string;
  markClassName?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 text-[0.9375rem] font-semibold tracking-tight text-(--m-ink)",
        className,
      )}
    >
      <LogoMark className={markClassName} />
      parley
    </span>
  );
}

export function TrafficLights({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("flex items-center gap-1.5", className)}
    >
      <span className="size-2.5 rounded-full bg-[#ff5f57]" />
      <span className="size-2.5 rounded-full bg-[#febc2e]" />
      <span className="size-2.5 rounded-full bg-[#28c840]" />
    </div>
  );
}

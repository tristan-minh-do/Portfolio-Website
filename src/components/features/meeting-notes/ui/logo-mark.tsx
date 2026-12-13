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
          y1={20}
          y2={20 - bar.height}
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          animate={
            shouldReduceMotion
              ? undefined
              : { y2: [20 - bar.height, 20 - bar.height * 0.35, 20 - bar.height] }
          }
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

export function TrafficLights() {
  return (
    <div className="flex items-center gap-1.5" aria-hidden="true">
      <span className="size-[10px] rounded-full bg-[#ff5f57]" />
      <span className="size-[10px] rounded-full bg-[#febc2e]" />
      <span className="size-[10px] rounded-full bg-[#28c840]" />
    </div>
  );
}

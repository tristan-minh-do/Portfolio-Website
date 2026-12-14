"use client";

import { animate, motion, useMotionValue, useReducedMotion, type AnimationPlaybackControls } from "motion/react";
import { useRef, type ComponentProps, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/src/lib/utils";
import { citedEaseOut as EASE_OUT, citedFocus as FOCUS } from "@/src/theme";

const PILL = {
  secondary: "bg-(--panel) text-(--ink) hover:bg-[#ebebeb] dark:bg-[#1f1f1f] dark:hover:bg-[#262626]",
  outline: "text-(--ink) shadow-[inset_0_0_0_1px_var(--line)] hover:bg-(--panel)",
  white: "bg-(--card) text-(--ink) shadow-[0_0_0_1px_rgb(0_0_0/0.06),0_1px_2px_rgb(0_0_0/0.06)] dark:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08)]",
  blue: "bg-[#1a5cff] text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.25),0_0_0_1px_#0a4bff,0_6px_16px_-6px_rgb(26_92_255/0.6)] hover:bg-[#2b68ff]",
} as const;

const SIZE = {
  md: "h-10 text-sm",
  sm: "h-8 text-[13px]",
} as const;

const PRIMARY_SHADOW_LIGHT = [
  "inset 0 1px 0 rgb(255 255 255 / 0.95)",
  "inset 0 0 0 1px rgb(255 255 255 / 0.7)",
  "0 1px 2px rgb(0 0 0 / 0.04)",
  "0 0 0 1px rgb(0 0 0 / 0.06)",
].join(", ");

const PRIMARY_SHADOW_DARK = [
  "inset 0 220px 4px -200px rgb(255 255 255 / 0.04)",
  "inset 0 1px 0 rgb(255 255 255 / 0.24)",
  "inset 0 0 0 1px rgb(255 255 255 / 0.16)",
  "0 12px 12px -6px rgb(0 0 0 / 0.04)",
  "0 6px 6px -3px rgb(0 0 0 / 0.08)",
  "0 3px 3px -1.5px rgb(0 0 0 / 0.12)",
  "0 1px 1px rgb(0 0 0 / 0.16)",
  "0 0 0 1px #202020",
].join(", ");

const PRIMARY_STYLE: CSSProperties = {
  ["--pill-shadow-light" as string]: PRIMARY_SHADOW_LIGHT,
  ["--pill-shadow-dark" as string]: PRIMARY_SHADOW_DARK,
};

const GLOW =
  "conic-gradient(#0a4bff 0deg, #3d8bff 110deg, #8fd3ff 200deg, #1a5cff 280deg, #0a4bff 360deg)";

type PillProps = ComponentProps<typeof motion.a> & {
  variant?: "primary" | keyof typeof PILL;
  size?: keyof typeof SIZE;
  /** Lock primary chrome to the dark look regardless of theme. */
  tone?: "auto" | "dark";
};

const PRIMARY_DARK =
  "bg-[linear-gradient(#333333_0%,#202020_100%)] text-[#fafafa] shadow-[var(--pill-shadow-dark)]";
const PRIMARY_LIGHT =
  "bg-transparent text-[#202020] shadow-[var(--pill-shadow-light)]";

export function PillButton({
  variant = "primary",
  size = "md",
  tone = "auto",
  className,
  children,
  ...props
}: PillProps) {
  const reduce = useReducedMotion();
  const turn = useMotionValue(0);
  const spin = useRef<AnimationPlaybackControls | null>(null);
  const primary = variant === "primary";
  const forceDark = primary && tone === "dark";

  const start = () => {
    if (!primary || reduce) return;
    spin.current?.stop();
    const from = turn.get();
    spin.current = animate(turn, [from, from + 360], { duration: 3, ease: "linear", repeat: Infinity });
  };
  const stop = () => spin.current?.stop();

  return (
    <motion.a
      whileHover="hover"
      whileTap={{ scale: 0.97 }}
      onHoverStart={start}
      onHoverEnd={stop}
      transition={{ duration: 0.12, ease: EASE_OUT }}
      style={primary ? PRIMARY_STYLE : undefined}
      className={cn(
        "relative isolate inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full font-medium tracking-[-0.01em] whitespace-nowrap select-none",
        FOCUS,
        SIZE[size],
        primary
          ? cn(
              forceDark
                ? PRIMARY_DARK
                : cn(
                    PRIMARY_LIGHT,
                    "dark:bg-[linear-gradient(#333333_0%,#202020_100%)] dark:text-[#fafafa] dark:shadow-[var(--pill-shadow-dark)]",
                  ),
              size === "md" ? "px-6" : "px-4",
            )
          : cn("gap-1.5 transition-colors duration-150", size === "md" ? "px-5" : "px-3.5", PILL[variant]),
        className,
      )}
      {...props}
    >
      {primary ? (
        <>
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit] [mask-image:linear-gradient(#000_0%,transparent_56%)]"
          >
            <motion.span
              style={{ rotate: turn, background: GLOW }}
              className={cn(
                "absolute left-1/2 rounded-full blur-[20px]",
                forceDark
                  ? "opacity-100 mix-blend-screen"
                  : "opacity-15 mix-blend-multiply dark:opacity-100 dark:mix-blend-screen",
                size === "md" ? "-top-10 -ml-[60px] size-[120px]" : "-top-8 -ml-12 size-24",
              )}
            />
          </span>
          <span className="relative inline-flex items-center gap-1.5">{children as ReactNode}</span>
        </>
      ) : (
        (children as ReactNode)
      )}
    </motion.a>
  );
}

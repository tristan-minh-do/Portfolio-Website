"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { cn } from "@/src/lib/utils";

/**
 * Shared building blocks for the Parley landing page. Every section uses these
 * so buttons, type, spacing and motion stay the same from top to bottom.
 * Colors come from the `--m-*` tokens set on the page wrapper.
 */

export const EASE_OUT = [0.23, 1, 0.32, 1] as const;

const PRESS = { scale: 0.97 } as const;
const PRESS_TRANSITION = { duration: 0.12, ease: EASE_OUT };

export const text = {
  display: "font-medium",
  h2: "font-medium text-[2.125rem] leading-[1.1] tracking-[-0.035em] text-balance text-(--m-ink) sm:text-5xl",
  lede: "max-w-[52ch] text-base text-pretty text-(--m-muted) sm:text-[0.9375rem] sm:leading-6",
} as const;

export function logoSrc(slug: string, color?: string) {
  return `https://cdn.simpleicons.org/${slug}${color ? `/${color}` : ""}`;
}

export function Section({
  id,
  labelledBy,
  className,
  children,
}: {
  id?: string;
  labelledBy: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn(
        "mx-auto max-w-6xl scroll-mt-6 px-4 py-20 sm:px-6 sm:py-28",
        className,
      )}
    >
      {children}
    </section>
  );
}

const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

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

export function SectionHeader({
  id,
  title,
  lede,
  className,
}: {
  id: string;
  title: ReactNode;
  lede?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mx-auto flex max-w-2xl flex-col items-center gap-4 text-center",
        className,
      )}
    >
      <h2 id={id} className={text.h2}>
        {title}
      </h2>
      {lede ? <p className={text.lede}>{lede}</p> : null}
    </div>
  );
}

export function Reveal({
  children,
  className,
  delay = 0,
  y = 16,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      animate={shouldReduceMotion ? { opacity: 1, y: 0 } : undefined}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : { duration: 0.6, delay, ease: EASE_OUT }
      }
    >
      {children}
    </motion.div>
  );
}

/**
 * Renders children at a fixed design size and scales them to the container
 * width, so product mockups keep their proportions like a screenshot would.
 */
export function Stage({
  width,
  height,
  children,
  className,
}: {
  width: number;
  height: number;
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState<number | null>(null);

  useIsomorphicLayoutEffect(() => {
    const node = ref.current;
    if (!node) {
      return;
    }

    const update = () => setScale(node.clientWidth / width);
    update();

    const observer = new ResizeObserver(update);
    observer.observe(node);
    return () => observer.disconnect();
  }, [width]);

  return (
    <div
      ref={ref}
      className={cn("relative w-full", className)}
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      <div
        className="absolute top-0 left-0 origin-top-left"
        style={{
          width,
          height,
          transform: `scale(${scale ?? 1})`,
          visibility: scale === null ? "hidden" : undefined,
        }}
      >
        {children}
      </div>
    </div>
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

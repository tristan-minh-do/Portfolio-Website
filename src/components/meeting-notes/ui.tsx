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
          transform: scale == null ? undefined : `scale(${scale})`,
        }}
      >
        {children}
      </div>
    </div>
  );
}

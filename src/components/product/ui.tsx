"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import { cn } from "@/src/lib/utils";

/**
 * Shared parts for the Marquee landing page. The look is a design file:
 * off-white page (near black in dark mode), double column guides with round joints, medium Inter with tight
 * tracking, Source Serif 4 for one emphasis word, mono spec tags, and
 * Figma-style selection frames. Signal orange #ff5b1f is the one accent.
 */

export const FONT_SANS = '"InterVariable", "Inter", system-ui, -apple-system, "Segoe UI", sans-serif';
export const FONT_SERIF = '"Source Serif 4", Georgia, serif';
export const FONT_MONO = '"Geist Mono", ui-monospace, SFMono-Regular, Menlo, monospace';

export const TOKENS = {
  "--brand": "#ff5b1f",
  "--serif": FONT_SERIF,
  "--mono": FONT_MONO,
  fontFamily: FONT_SANS,
  fontFeatureSettings: '"cv01"',
} as CSSProperties;

/**
 * Theme colors as CSS variables, light and dark. Every surface, line and tint on
 * the page uses these, so the `.dark` class on <html> switches the whole page.
 * `--ink` is the text color and also the base for hairlines and tints (`--ink` at
 * 6% is a black hairline in light mode and a white one in dark mode).
 */
export const THEME = cn(
  "[--page:#fcfcfc] [--ink:#1d1d1f] [--surface:#ffffff] [--surface-2:#f6f6f7] [--surface-3:#f2f2f3] [--brand-ink:#d9480f]",
  "dark:[--page:#0b0b0c] dark:[--ink:#ededee] dark:[--surface:#161618] dark:[--surface-2:#101012] dark:[--surface-3:#222225] dark:[--brand-ink:#ff8a5c]",
);

/** True when the page is in dark mode (`.dark` on <html>). For colors that Motion animates, which cannot use CSS variables. */
export function useIsDark() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const root = document.documentElement;
    const read = () => setDark(root.classList.contains("dark"));
    read();
    const observer = new MutationObserver(read);
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);
  return dark;
}

export const MONO = "[font-family:var(--mono)]";
export const SERIF = "[font-family:var(--serif)] font-normal tracking-[-0.02em]";
export const EASE = [0.22, 1, 0.36, 1] as const;

const FONTS_HREF =
  "https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;500&family=Source+Serif+4:opsz,wght@8..60,400&display=swap";

export function Fonts() {
  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link rel="stylesheet" href="https://rsms.me/inter/inter.css" precedence="default" />
      <link rel="stylesheet" href={FONTS_HREF} precedence="default" />
    </>
  );
}

/** Width of the double guide on each side of the column (two lines, 8 px apart). */
const RAIL = "w-2 border-x border-(--ink)/[0.06]";

/** The double guides on both sides of the column. Place inside a `relative` box as wide as the column. */
export function Rails({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0", className)}>
      <div className={cn("absolute inset-y-0 left-0", RAIL)} />
      <div className={cn("absolute inset-y-0 right-0", RAIL)} />
    </div>
  );
}

/** The page: theme colors, fonts and the page background. */
export function Shell({ children }: { children: ReactNode }) {
  return (
    <div style={TOKENS} className={cn(THEME, "relative min-h-screen w-full bg-(--page) text-(--ink) antialiased")}>
      {children}
    </div>
  );
}

/** The centered page column with the double guides on both sides. */
export function Column({ children, className, railsClassName }: { children: ReactNode; className?: string; railsClassName?: string }) {
  return (
    <div className={cn("relative mx-auto max-w-6xl", className)}>
      <Rails className={railsClassName} />
      {children}
    </div>
  );
}

/** Joint where a horizontal line meets a double guide: a small white circle. */
function Joint({ side }: { side: "left" | "right" }) {
  return (
    <span
      aria-hidden
      className={cn(
        "absolute top-1/2 z-10 size-2 -translate-y-1/2 rounded-full bg-(--surface) shadow-sm ring-1 shadow-black/10 ring-(--ink)/10",
        side === "left" ? "left-1 -translate-x-1/2" : "right-1 translate-x-1/2",
      )}
    />
  );
}

/** Joints for both guides. Place on a horizontal line inside the column. */
export function Joints() {
  return (
    <>
      <Joint side="left" />
      <Joint side="right" />
    </>
  );
}

/** Hairline between sections, with a joint on each double guide. */
export function GuideRule() {
  return (
    <div aria-hidden className="relative h-px bg-(--ink)/[0.06]">
      <Joints />
    </div>
  );
}

const KNOBS = ["-left-[4px] -top-[4px]", "-right-[4px] -top-[4px]", "-bottom-[4px] -left-[4px]", "-bottom-[4px] -right-[4px]"] as const;

/** Figma-style selection: orange outline, corner handles, optional mono tag. `animate` draws the frame on after the word is already visible. */
export function Selection({
  children,
  label,
  labelPosition = "bottom",
  className,
  animate: shouldAnimate = false,
}: {
  children: ReactNode;
  label?: string;
  labelPosition?: "top" | "bottom";
  className?: string;
  animate?: boolean;
}) {
  const reduce = useReducedMotion();
  const play = shouldAnimate && !reduce;
  const labelClass = cn(
    "absolute left-1/2 z-10 -translate-x-1/2 rounded-[4px] bg-(--brand) px-1.5 py-0.5 text-[11px] leading-4 font-medium tracking-normal whitespace-nowrap text-white",
    MONO,
    labelPosition === "top" ? "bottom-[calc(100%+8px)]" : "top-[calc(100%+8px)]",
  );

  return (
    <span className={cn("relative inline-block", !play && "bg-(--brand)/[0.07] outline-[1.5px] outline-(--brand) outline-solid", className)}>
      {children}
      {play && (
        <motion.span
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-(--brand)/[0.07] outline-[1.5px] outline-(--brand) outline-solid"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.35, delay: 0.45, ease: EASE }}
        />
      )}
      {KNOBS.map((k, index) => (
        <motion.span
          key={k}
          aria-hidden
          className={cn("absolute size-[7px] border-[1.5px] border-(--brand) bg-(--surface)", k)}
          initial={play ? { scale: 0 } : false}
          animate={{ scale: 1 }}
          transition={play ? { type: "spring", bounce: 0.35, duration: 0.3, delay: 0.55 + index * 0.04 } : { duration: 0 }}
        />
      ))}
      {label &&
        (play ? (
          <motion.span
            aria-hidden
            className={labelClass}
            initial={{ opacity: 0, y: labelPosition === "top" ? 4 : -4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: 0.7, ease: "easeOut" }}
          >
            {label}
          </motion.span>
        ) : (
          <span aria-hidden className={labelClass}>
            {label}
          </span>
        ))}
    </span>
  );
}

/**
 * Text marks: `*word*` serif, `**word**` brand orange, `[word|label]` selection
 * frame with a mono tag. Use one or two marks per line.
 */
export function Rich({ children, animate = false }: { children: string; animate?: boolean }) {
  return (
    <>
      {children.split(/(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\])/g).map((part, i) => {
        if (part.startsWith("**") && part.endsWith("**")) return <span key={i} className="text-(--brand-ink)">{part.slice(2, -2)}</span>;
        if (part.length > 2 && part.startsWith("*") && part.endsWith("*"))
          return (
            <span key={i} className={SERIF}>
              {part.slice(1, -1)}
            </span>
          );
        if (part.startsWith("[") && part.endsWith("]")) {
          const [text, label] = part.slice(1, -1).split("|");
          return (
            <Selection key={i} label={label} animate={animate} className="-mx-[0.06em] px-[0.06em]">
              {text}
            </Selection>
          );
        }
        return part;
      })}
    </>
  );
}

/** Small mono label on a white chip. */
export function SpecTag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md bg-(--surface) px-1.5 py-0.5 text-[11.5px] leading-4 whitespace-nowrap text-neutral-500 dark:text-neutral-400 shadow-[0_0_0_1px_color-mix(in_oklab,var(--ink)_8%,transparent),0_1px_2px_rgb(0_0_0/0.04)]",
        MONO,
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Type styles shared by the sections. */
export const text = {
  h1: "text-[44px] leading-[1.03] font-medium tracking-[-0.04em] text-balance sm:text-[64px]",
  h2: "text-[34px] leading-[1.08] font-medium tracking-[-0.035em] text-balance sm:text-[42px]",
  lede: "text-[15.5px] leading-relaxed text-pretty text-neutral-500 dark:text-neutral-400",
  muted: "text-neutral-500 dark:text-neutral-400",
  faint: "text-neutral-400 dark:text-neutral-500",
} as const;

/** A page section with an anchor id and the standard padding. */
export function Section({ id, className, children }: { id?: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} className={cn("scroll-mt-14 px-6 py-20 sm:px-10", className)}>
      {children}
    </section>
  );
}

/** Small brand-tinted label above a section title. */
export function Eyebrow({ children }: { children: ReactNode }) {
  return <span className="w-fit rounded-md bg-(--brand)/[0.08] px-2 py-0.5 text-[12.5px] font-medium tracking-[-0.005em] text-(--brand-ink)">{children}</span>;
}

/** Eyebrow, then the section title (`*word*` serif marks), then an optional lede. */
export function SectionHeader({ label, title, sub }: { label: string; title: string; sub?: string }) {
  return (
    <div className="flex flex-col gap-5">
      <Eyebrow>{label}</Eyebrow>
      <h2 className={cn("max-w-2xl", text.h2)}>
        <Rich>{title}</Rich>
      </h2>
      {sub && <p className={cn("max-w-xl", text.lede)}>{sub}</p>}
    </div>
  );
}

/** Double hairline frame. Only around a UI demo, never around plain text. */
export function Frame({ children, className, innerClassName }: { children: ReactNode; className?: string; innerClassName?: string }) {
  return (
    <div className={cn("rounded-[22px] bg-(--surface)/50 p-1.5 shadow-[0_0_0_1px_color-mix(in_oklab,var(--ink)_7%,transparent)]", className)}>
      <div className={cn("rounded-[16px] bg-(--surface) shadow-[0_0_0_1px_color-mix(in_oklab,var(--ink)_6%,transparent),0_1px_2px_-1px_rgb(0_0_0/0.06),0_2px_4px_0_rgb(0_0_0/0.04)]", innerClassName)}>
        {children}
      </div>
    </div>
  );
}

export const buttonClass = (variant: "primary" | "outline" = "primary", className?: string) =>
  cn(
    "inline-flex h-9 items-center justify-center gap-1.5 rounded-[10px] px-3.5 text-[13.5px] font-medium tracking-[-0.01em] whitespace-nowrap outline-none transition-[filter,scale] duration-150 ease-out select-none focus-visible:ring-2 focus-visible:ring-(--brand)/40 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-60 motion-reduce:transition-none [&_svg]:size-4",
    variant === "primary"
      ? "bg-[linear-gradient(#ff6a33,#f04d12)] text-white shadow-[0_0_0_1px_#c93a08,inset_0_1px_0_rgb(255_255_255/0.22),inset_0_-3px_6px_-3px_rgb(110_32_8/0.18),0_1px_1px_rgb(160_54_16/0.12),0_2px_4px_rgb(160_54_16/0.16)] hover:brightness-[1.06]"
      : "bg-[linear-gradient(var(--surface),color-mix(in_oklab,var(--surface),var(--ink)_3%))] text-(--ink) shadow-[0_0_0_1px_color-mix(in_oklab,var(--ink)_9%,transparent),0_1px_1px_rgb(0_0_0/0.03),0_2px_4px_rgb(0_0_0/0.04)] hover:brightness-[0.97]",
    className,
  );

/** A link by default; with `onClick` it is a button (for actions that open a modal). */
export function Button({
  href = "#",
  onClick,
  variant = "primary",
  className,
  children,
}: {
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "outline";
  className?: string;
  children: ReactNode;
}) {
  if (onClick)
    return (
      <button type="button" aria-haspopup="dialog" onClick={onClick} className={buttonClass(variant, className)}>
        {children}
      </button>
    );
  return (
    <a href={href} className={buttonClass(variant, className)}>
      {children}
    </a>
  );
}

export type Box = { x: number; y: number; width: number; height: number };
export type Active<T> = { id: T; box: Box } | null;

/**
 * Layers you can select like in a design tool. `layer(id)` goes on each
 * element; the innermost hovered layer wins. Boxes are measured relative to
 * `root`, and measured again on resize and when fonts load.
 */
export function useLayers<T extends string, R extends HTMLElement = HTMLDivElement>(initial: T | null = null) {
  const root = useRef<R>(null);
  const nodes = useRef(new Map<T, HTMLElement>());
  const [active, setActive] = useState<Active<T>>(null);
  const current = useRef<T | null>(initial);

  const select = useCallback((id: T) => {
    const outer = root.current?.getBoundingClientRect();
    const rect = nodes.current.get(id)?.getBoundingClientRect();
    if (!outer || !rect) return;
    current.current = id;
    setActive({ id, box: { x: rect.left - outer.left, y: rect.top - outer.top, width: rect.width, height: rect.height } });
  }, []);

  const clear = useCallback(() => {
    current.current = null;
    setActive(null);
  }, []);

  useEffect(() => {
    const remeasure = () => current.current && select(current.current);
    remeasure();
    document.fonts?.ready.then(remeasure);
    window.addEventListener("resize", remeasure);
    return () => window.removeEventListener("resize", remeasure);
  }, [select]);

  const layer = (id: T) => ({
    ref: (el: HTMLElement | null) => {
      if (el) nodes.current.set(id, el);
      else nodes.current.delete(id);
    },
    onPointerOver: (e: ReactPointerEvent) => {
      e.stopPropagation();
      if (current.current !== id) select(id);
    },
  });

  return { root, active, select, clear, layer };
}

/** Digits that roll when the value changes, for the live size tag. */
export function RollingNumber({ value }: { value: number }) {
  const reduce = useReducedMotion();
  const digits = String(Math.round(value));
  if (reduce) return <>{digits}</>;
  return (
    <span className="inline-flex tabular-nums">
      {digits.split("").map((d, i) => (
        <span key={digits.length - i} className="relative inline-flex overflow-hidden">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={d}
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "-100%", opacity: 0 }}
              transition={{ type: "spring", bounce: 0, duration: 0.3 }}
            >
              {d}
            </motion.span>
          </AnimatePresence>
        </span>
      ))}
    </span>
  );
}

const HANDLES = ["-top-[3px] -left-[3px]", "-top-[3px] -right-[3px]", "-right-[3px] -bottom-[3px]", "-bottom-[3px] -left-[3px]"] as const;

/**
 * The shared selection frame from vibrant.design: one frame slides between
 * layers. It animates left/top/width/height (not scale), so the 1px border,
 * the handles and the tag never stretch. The tag shows the live size.
 */
export function LayerSelection<T extends string>({
  active,
  pad = { x: 4, y: 3 },
  handle = 5,
  tag,
}: {
  active: Active<T>;
  pad?: { x: number; y: number };
  handle?: number;
  tag?: (id: T) => ReactNode;
}) {
  const reduce = useReducedMotion();
  const frame = active && {
    left: active.box.x - pad.x,
    top: active.box.y - pad.y,
    width: active.box.width + pad.x * 2,
    height: active.box.height + pad.y * 2,
  };
  const instant = { duration: 0 };
  const slide = { type: "spring", bounce: 0.15, duration: 0.35 } as const;

  return (
    <>
      <AnimatePresence>
        {frame ? (
          <motion.span
            key="selection"
            aria-hidden
            className="pointer-events-none absolute z-20 border border-(--brand)"
            initial={{ opacity: 0, scale: 0.92, ...frame }}
            animate={{ opacity: 1, scale: 1, ...frame }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={reduce ? instant : { ...slide, opacity: { duration: 0.15, ease: "easeOut" }, scale: { type: "spring", bounce: 0.3, duration: 0.25 } }}
          >
            {HANDLES.map((position, index) => (
              <motion.span
                key={position}
                style={{ width: handle, height: handle, margin: (5 - handle) / 2 }}
                className={cn("absolute border border-(--brand) bg-(--surface)", position)}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={reduce ? instant : { type: "spring", bounce: 0.4, duration: 0.25, delay: 0.06 + index * 0.03 }}
              />
            ))}
          </motion.span>
        ) : null}
      </AnimatePresence>
      {/* The tag is a sibling, outside AnimatePresence: it slides with the frame and goes away the moment the selection ends. */}
      {active && frame ? (
        <motion.span
          aria-hidden
          className={cn(
            "pointer-events-none absolute z-20 -translate-x-1/2 rounded-[3px] bg-(--brand) px-1 py-px text-[9.5px] leading-3 font-medium tracking-normal whitespace-nowrap text-white tabular-nums",
            MONO,
          )}
          initial={{ opacity: 0, y: -4, left: frame.left + frame.width / 2, top: frame.top + frame.height + 5 }}
          animate={{ opacity: 1, y: 0, left: frame.left + frame.width / 2, top: frame.top + frame.height + 5 }}
          transition={reduce ? instant : { ...slide, opacity: { duration: 0.2, ease: "easeOut", delay: 0.12 }, y: { duration: 0.2, ease: "easeOut", delay: 0.12 } }}
        >
          {tag ? (
            tag(active.id)
          ) : (
            <span className="inline-flex items-center gap-[0.3em]">
              <RollingNumber value={active.box.width} />×<RollingNumber value={active.box.height} />
            </span>
          )}
        </motion.span>
      ) : null}
    </>
  );
}

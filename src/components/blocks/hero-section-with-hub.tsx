"use client";

import { wrap } from "motion";
import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useReducedMotion,
} from "motion/react";
import { useId, useRef, useState } from "react";
import { cn } from "@/src/lib/utils";

type DiagramNode = {
  name: string;
  slug: string;
  brandColor: string;
  ink: "color" | "dark";
  x: number;
  y: number;
  hideOnNarrow?: boolean;
};

const CANVAS = { w: 1200, h: 400 } as const;
const HUB = { x: 600, y: 200 };

type Trace = {
  id: string;
  d: string;
  hideOnNarrow?: boolean;
};

type DiagramMark = {
  x: number;
  y: number;
  hideOnNarrow?: boolean;
};

type Offshoot = DiagramMark & {
  dx: number;
  dy: number;
};

const TRACES: Trace[] = [
  { id: "left-main", d: "M 150 200 H 554" },
  { id: "right-main", d: "M 646 200 H 1050" },
  { id: "upper", d: "M 200 88 H 1000", hideOnNarrow: true },
  { id: "hub-riser", d: "M 600 154 V 88", hideOnNarrow: true },
  { id: "col-left", d: "M 200 88 V 306", hideOnNarrow: true },
  { id: "col-right", d: "M 1000 88 V 306", hideOnNarrow: true },
  { id: "figma", d: "M 264 200 V 232" },
  { id: "slack", d: "M 936 200 V 232" },
];

const JUNCTIONS: DiagramMark[] = [
  { x: 200, y: 88, hideOnNarrow: true },
  { x: 264, y: 200 },
  { x: 200, y: 200, hideOnNarrow: true },
  { x: 600, y: 88, hideOnNarrow: true },
  { x: 936, y: 200 },
  { x: 1000, y: 200, hideOnNarrow: true },
  { x: 1000, y: 88, hideOnNarrow: true },
];

const OFFSHOOTS: Offshoot[] = [
  { x: 320, y: 88, dx: 0, dy: -12, hideOnNarrow: true },
  { x: 390, y: 88, dx: 0, dy: 12, hideOnNarrow: true },
  { x: 810, y: 88, dx: 0, dy: -12, hideOnNarrow: true },
  { x: 880, y: 88, dx: 0, dy: 12, hideOnNarrow: true },
  { x: 330, y: 200, dx: 0, dy: -12 },
  { x: 410, y: 200, dx: 0, dy: 12 },
  { x: 790, y: 200, dx: 0, dy: -12 },
  { x: 870, y: 200, dx: 0, dy: 12 },
  { x: 200, y: 140, dx: -12, dy: 0, hideOnNarrow: true },
  { x: 200, y: 260, dx: 12, dy: 0, hideOnNarrow: true },
  { x: 1000, y: 140, dx: 12, dy: 0, hideOnNarrow: true },
  { x: 1000, y: 260, dx: -12, dy: 0, hideOnNarrow: true },
];

const NAV_LINKS = [
  { href: "#collections", label: "Collections" },
  { href: "#templates", label: "Templates" },
  { href: "#teams", label: "Teams" },
  { href: "#pricing", label: "Pricing" },
  { href: "#journal", label: "Journal" },
] as const;

const NODES: DiagramNode[] = [
  {
    name: "Sheets",
    slug: "googlesheets",
    brandColor: "34A853",
    ink: "color",
    x: 200,
    y: 88,
    hideOnNarrow: true,
  },
  {
    name: "Discord",
    slug: "discord",
    brandColor: "5865F2",
    ink: "color",
    x: 120,
    y: 200,
  },
  {
    name: "Figma",
    slug: "figma",
    brandColor: "F24E1E",
    ink: "color",
    x: 264,
    y: 248,
  },
  {
    name: "GitHub",
    slug: "github",
    brandColor: "181717",
    ink: "dark",
    x: 200,
    y: 328,
    hideOnNarrow: true,
  },
  {
    name: "Google Drive",
    slug: "googledrive",
    brandColor: "4285F4",
    ink: "color",
    x: 1000,
    y: 88,
    hideOnNarrow: true,
  },
  {
    name: "Dropbox",
    slug: "dropbox",
    brandColor: "0061FF",
    ink: "color",
    x: 936,
    y: 248,
  },
  {
    name: "Notion",
    slug: "notion",
    brandColor: "000000",
    ink: "dark",
    x: 1080,
    y: 200,
  },
  {
    name: "Linear",
    slug: "linear",
    brandColor: "5E6AD2",
    ink: "color",
    x: 1000,
    y: 328,
    hideOnNarrow: true,
  },
];

const PRESS = { scale: 0.96 } as const;
const PRESS_TRANSITION = {
  duration: 0.12,
  ease: [0.23, 1, 0.32, 1] as const,
};

function pct(x: number, y: number) {
  return {
    left: `${(x / CANVAS.w) * 100}%`,
    top: `${(y / CANVAS.h) * 100}%`,
  };
}

function HubGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect
        x="8"
        y="11"
        width="16"
        height="3"
        rx="1.5"
        className="fill-white"
      />
      <rect
        x="8"
        y="18"
        width="16"
        height="3"
        rx="1.5"
        className="fill-white"
      />
    </svg>
  );
}

function LogoMark({ node }: { node: DiagramNode }) {
  const lightSrc = `https://cdn.simpleicons.org/${node.slug}/${node.brandColor}`;

  if (node.ink !== "dark") {
    return (
      <img
        src={lightSrc}
        alt=""
        width={22}
        height={22}
        draggable={false}
        className="size-[52%] object-contain select-none"
      />
    );
  }

  return (
    <>
      <img
        src={lightSrc}
        alt=""
        width={22}
        height={22}
        draggable={false}
        className="size-[52%] object-contain select-none dark:hidden"
      />
      <img
        src={`https://cdn.simpleicons.org/${node.slug}/f4f4f0`}
        alt=""
        width={22}
        height={22}
        draggable={false}
        className="hidden size-[52%] object-contain select-none dark:block"
      />
    </>
  );
}

function Wordmark() {
  return (
    <a
      href="#top"
      aria-label="Homepage"
      className="inline-flex items-center gap-2 rounded-full text-(--folio-ink) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--folio-ink)"
    >
      <span className="grid size-6 place-items-center rounded-md bg-linear-to-b from-[#6d8bff] to-(--folio-blue)">
        <HubGlyph className="size-3.5" />
      </span>
      <span className="text-sm font-medium tracking-tight">Folio</span>
    </a>
  );
}

function PillLink({
  href,
  children,
  variant,
}: {
  href: string;
  children: string;
  variant: "solid" | "outline";
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.a
      href={href}
      whileTap={shouldReduceMotion ? undefined : PRESS}
      transition={PRESS_TRANSITION}
      className={cn(
        "relative inline-flex min-h-11 items-center justify-center rounded-full px-3.5 py-2 text-base font-medium sm:min-h-9 sm:px-3.5 sm:py-1.5 sm:text-sm",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--folio-ink)",
        variant === "solid" && "bg-(--folio-ink) text-(--folio-card)",
        variant === "outline" &&
          "bg-(--folio-card) text-(--folio-ink) ring-1 ring-black/10 dark:ring-white/12",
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

function NavBar() {
  const [open, setOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <header className="relative z-20">
      <nav
        aria-label="Primary"
        className="mx-auto grid max-w-6xl grid-cols-[1fr_auto] items-center gap-3 px-4 py-4 sm:px-6 lg:grid-cols-[1fr_auto_1fr]"
      >
        <Wordmark />
        <ul role="list" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm text-(--folio-muted) hover:text-(--folio-ink) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--folio-ink)"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="hidden justify-self-end lg:block">
          <PillLink href="#talk" variant="outline">
            Talk with us
          </PillLink>
        </div>
        <button
          type="button"
          className="relative grid size-11 place-items-center justify-self-end rounded-full text-(--folio-ink) ring-1 ring-black/10 lg:hidden dark:ring-white/12"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span aria-hidden="true" className="flex w-4 flex-col gap-1">
            <span
              className={cn(
                "h-px w-full bg-current",
                open && "translate-y-1 rotate-45",
              )}
            />
            <span
              className={cn("h-px w-full bg-current", open && "opacity-0")}
            />
            <span
              className={cn(
                "h-px w-full bg-current",
                open && "-translate-y-1 -rotate-45",
              )}
            />
          </span>
          <span
            aria-hidden="true"
            className="absolute top-1/2 left-1/2 size-[max(100%,2.75rem)] -translate-1/2 pointer-fine:hidden"
          />
        </button>
      </nav>
      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-nav"
            initial={shouldReduceMotion ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="border-t border-black/6 bg-(--folio-paper) px-4 py-4 lg:hidden dark:border-white/8"
          >
            <ul role="list" className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex min-h-11 items-center rounded-xl px-3 text-base text-(--folio-ink) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--folio-ink)"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-3">
              <PillLink href="#talk" variant="outline">
                Talk with us
              </PillLink>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

function ConnectionLayer() {
  const uid = useId();
  const shouldReduceMotion = useReducedMotion();
  const beamRefs = useRef<(SVGPathElement | null)[]>([]);
  const sparkRefs = useRef<(SVGPathElement | null)[]>([]);
  const offsets = useRef<number[]>([]);

  useAnimationFrame((_, delta) => {
    if (shouldReduceMotion) {
      return;
    }

    beamRefs.current.forEach((el, index) => {
      if (!el) {
        return;
      }
      const length = el.getTotalLength();
      if (length === 0) {
        return;
      }
      const current = offsets.current[index] ?? 0;
      const next = wrap(0, length, current - (length * delta) / 3600);
      offsets.current[index] = next;
      el.style.strokeDashoffset = `${next}`;

      const spark = sparkRefs.current[index];
      if (spark) {
        spark.style.strokeDashoffset = `${wrap(0, length, next + length * 0.38)}`;
      }
    });
  });

  return (
    <svg
      viewBox={`0 0 ${CANVAS.w} ${CANVAS.h}`}
      className="pointer-events-none absolute inset-0 size-full"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <filter id={`${uid}-glow`} x="-20%" y="-40%" width="140%" height="180%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="3.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {TRACES.map((trace) => (
        <path
          key={`${trace.id}-glow`}
          d={trace.d}
          className={cn(
            "stroke-[#4b6bfb]/20 dark:stroke-[#6d8bff]/30",
            trace.hideOnNarrow && "max-md:hidden",
          )}
          strokeWidth={7}
          strokeLinecap="round"
        />
      ))}

      {TRACES.map((trace) => (
        <path
          key={`${trace.id}-base`}
          d={trace.d}
          className={cn(
            "stroke-(--folio-line)",
            trace.hideOnNarrow && "max-md:hidden",
          )}
          strokeWidth={1.25}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      ))}

      {OFFSHOOTS.map((tick, index) => (
        <path
          key={`tick-${index}`}
          d={`M ${tick.x} ${tick.y} l ${tick.dx} ${tick.dy}`}
          className={cn(
            "stroke-(--folio-line)",
            tick.hideOnNarrow && "max-md:hidden",
          )}
          strokeWidth={1.15}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      ))}

      {JUNCTIONS.map((pad, index) => (
        <circle
          key={`pad-${index}`}
          cx={pad.x}
          cy={pad.y}
          r={3}
          className={cn(
            "fill-(--folio-paper) stroke-(--folio-line)",
            pad.hideOnNarrow && "max-md:hidden",
          )}
          strokeWidth={1.15}
        />
      ))}

      {shouldReduceMotion
        ? null
        : TRACES.map((trace, index) => (
            <g key={`${trace.id}-beams`}>
              <path
                ref={(node) => {
                  beamRefs.current[index] = node;
                }}
                d={trace.d}
                className={cn(
                  "stroke-[#4b6bfb] dark:stroke-[#8aa0ff]",
                  trace.hideOnNarrow && "max-md:hidden",
                )}
                strokeWidth={2}
                strokeLinecap="round"
                strokeDasharray="22 190"
                filter={`url(#${uid}-glow)`}
              />
              <path
                ref={(node) => {
                  sparkRefs.current[index] = node;
                }}
                d={trace.d}
                className={cn(
                  "stroke-[#8aa0ff] dark:stroke-[#c5d0ff]",
                  trace.hideOnNarrow && "max-md:hidden",
                )}
                strokeWidth={1.35}
                strokeLinecap="round"
                strokeDasharray="7 205"
              />
            </g>
          ))}
    </svg>
  );
}

function Diagram() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <figure className="relative mx-auto mt-8 w-full max-w-6xl px-2 sm:mt-10 sm:px-4">
      <div className="relative aspect-3/1 w-full">
        <ConnectionLayer />

        <span
          className="absolute z-10 hidden -translate-x-1/2 -translate-y-1/2 rounded-full bg-(--folio-card) px-2.5 py-1 text-[0.6875rem] text-(--folio-muted) ring-1 ring-black/8 sm:inline-flex dark:ring-white/10"
          style={pct(432, 88)}
        >
          Intake
        </span>
        <span
          className="absolute z-10 hidden -translate-x-1/2 -translate-y-1/2 rounded-full bg-(--folio-card) px-2.5 py-1 text-[0.6875rem] text-(--folio-muted) ring-1 ring-black/8 sm:inline-flex dark:ring-white/10"
          style={pct(768, 88)}
        >
          Archive
        </span>
        <p
          className="absolute hidden -translate-x-1/2 -translate-y-1/2 text-[0.6875rem] text-(--folio-muted) md:block"
          style={pct(408, 248)}
        >
          Fresh from the field
        </p>
        <p
          className="absolute hidden -translate-x-1/2 -translate-y-1/2 text-[0.6875rem] text-(--folio-muted) md:block"
          style={pct(792, 248)}
        >
          Ready for the brief
        </p>

        <div
          className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
          style={pct(HUB.x, HUB.y)}
        >
          <div className="grid size-14 place-items-center rounded-2xl bg-linear-to-b from-[#6d8bff] to-(--folio-blue) shadow-[0_8px_20px_-8px_#4b6bfb] sm:size-16 dark:shadow-none">
            <HubGlyph className="size-7 sm:size-8" />
          </div>
        </div>

        {NODES.map((node) => (
          <a
            key={node.slug}
            href={`#${node.slug}`}
            aria-label={`${node.name} source`}
            className={cn(
              "absolute z-20 -translate-x-1/2 -translate-y-1/2 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--folio-ink)",
              node.hideOnNarrow && "max-md:hidden",
            )}
            style={pct(node.x, node.y)}
          >
            <motion.span
              whileHover={shouldReduceMotion ? undefined : { y: -3 }}
              transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
              className="grid size-10 place-items-center rounded-xl bg-(--folio-card) shadow-[0_8px_18px_-10px_oklch(0_0_0/0.28)] ring-1 ring-black/6 sm:size-11 dark:shadow-none dark:inset-ring dark:ring-white/10 dark:inset-ring-white/6"
            >
              <LogoMark node={node} />
            </motion.span>
          </a>
        ))}
      </div>
      <figcaption className="sr-only">
        Field tools send work into Folio. Filed briefs leave from the other
        side.
      </figcaption>
    </figure>
  );
}

export default function HeroSectionWithHub() {
  return (
    <div
      id="top"
      className="relative isolate min-h-dvh w-full overflow-x-clip  antialiased scheme-light [--folio-blue:#4b6bfb] [--folio-card:#ffffff] [--folio-ink:#1a1a1a] [--folio-line:#cfcfc8] [--folio-muted:#5f5f5b] [--folio-paper:#fafaf7] selection:bg-(--folio-blue)/15 selection:text-(--folio-ink) dark:scheme-dark dark:[--folio-card:#1c1c1a] dark:[--folio-ink:#f4f4f0] dark:[--folio-line:#3f3f3a] dark:[--folio-muted:#a8a89f] dark:[--folio-paper:#0e0e0c]"
    >

      <main>
        <section
          aria-labelledby="folio-hero-heading"
          className="relative px-4 pt-16 sm:px-6 sm:pt-24"
        >
          <div className="flex flex-col items-center gap-5 sm:gap-6">
            <h1
              id="folio-hero-heading"
              className="text-center text-2xl font-normal text-balance text-neutral-700 md:text-4xl lg:text-5xl dark:text-neutral-300"
            >
              Keep finished research
              <br />
              on a desk the brief can open
            </h1>
            <p className="max-w-[46ch] text-center text-base text-pretty text-(--muted) sm:text-[1.0625rem] sm:leading-7">
              Folio files interviews, tickets, and field notes. Writers and PMs
              pull from the same stack instead of booking the study again.
            </p>
          </div>
        </section>

        <section aria-label="How Folio files research">
          <Diagram />
        </section>
      </main>
    </div>
  );
}

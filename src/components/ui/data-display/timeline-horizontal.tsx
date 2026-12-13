"use client";
import { cn } from "@/src/lib/utils";
import { IconArrowLeft, IconArrowRight } from "@tabler/icons-react";
import { animate, motion, useMotionValue, useReducedMotion, useTransform, type MotionValue } from "motion/react";
import React, { useEffect, useRef, useState } from "react";

interface TimelineEntry {
  title: string;
  content: React.ReactNode;
}

const slideSpring = {
  type: "spring" as const,
  stiffness: 160,
  damping: 26,
  mass: 0.9,
};

export const HorizontalTimeline = ({ data }: { data: TimelineEntry[] }) => {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const dotRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeRef = useRef(0);
  const draggingRef = useRef(false);
  const animationRef = useRef<ReturnType<typeof animate> | null>(null);
  const x = useMotionValue(0);
  const lineWidth = useMotionValue(0);
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [viewportWidth, setViewportWidth] = useState(0);
  const [line, setLine] = useState({ left: 0, width: 0 });

  const count = data.length;
  const transition = reduceMotion ? { duration: 0 } : slideSpring;

  const progress = useTransform(x, (value) => {
    const width = viewportRef.current?.offsetWidth || 1;
    const max = Math.max(1, (count - 1) * width);
    return Math.min(1, Math.max(0, -value / max));
  });
  const fillWidth = useTransform(
    [progress, lineWidth],
    ([amount, width]) => Number(amount) * Number(width),
  );

  const go = (next: number) => {
    const clamped = Math.max(0, Math.min(count - 1, next));
    activeRef.current = clamped;
    setActive(clamped);
    const width = viewportRef.current?.offsetWidth ?? 0;
    animationRef.current?.stop();
    animationRef.current = animate(x, -clamped * width, transition);
  };

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const measure = () => {
      const width = viewport.offsetWidth;
      setViewportWidth(width);
      animationRef.current?.stop();
      x.set(-activeRef.current * width);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    return () => observer.disconnect();
  }, [x]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const measure = () => {
      const dots = dotRefs.current.filter(Boolean) as HTMLButtonElement[];
      if (dots.length < 2) {
        lineWidth.set(0);
        setLine({ left: 0, width: 0 });
        return;
      }

      const trackBox = track.getBoundingClientRect();
      const first = dots[0].getBoundingClientRect();
      const last = dots[dots.length - 1].getBoundingClientRect();
      const left = first.left - trackBox.left + first.width / 2;
      const width = last.left + last.width / 2 - (first.left + first.width / 2);

      lineWidth.set(width);
      setLine({ left, width });
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    return () => observer.disconnect();
  }, [count, lineWidth]);

  useEffect(() => () => animationRef.current?.stop(), []);

  useEffect(() => {
    if (paused || reduceMotion || count <= 1) return;

    const id = window.setInterval(() => {
      if (draggingRef.current) return;
      go((activeRef.current + 1) % count);
    }, 2500);

    return () => window.clearInterval(id);
  }, [paused, reduceMotion, count]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Changelog from my journey"
      className="w-full bg-background font-sans md:px-10"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") {
          event.preventDefault();
          go(active + 1);
        }
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          go(active - 1);
        }
      }}
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center px-4 pt-30 text-center md:px-8">
        <h2 className="mb-4 max-w-4xl type-h2">
          Changelog from my journey
        </h2>
        <p className="type-p max-w-md lg:max-w-xl">
          I&apos;ve been working on Aceternity for the past 2 years. Here&apos;s
          a timeline of my journey.
        </p>
      </div>

      <div
        ref={trackRef}
        className="relative mx-auto my-16 flex w-[90dvw]"
        role="tablist"
        aria-label="Journey years"
      >
          <div
            style={{ left: line.left, width: line.width }}
            className="absolute top-5 h-[2px] bg-neutral-200 dark:bg-neutral-700"
          >
            <motion.div
              style={{ width: fillWidth }}
              className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 shadow-[0_0_16px_rgba(99,102,241,0.65)]"
            />
          </div>

          {data.map((item, index) => (
            <TimelineStop
              key={item.title}
              title={item.title}
              index={index}
              count={count}
              selected={index === active}
              progress={progress}
              onSelect={() => go(index)}
              buttonRef={(node) => {
                dotRefs.current[index] = node;
              }}
            />
          ))}
      </div>

      <div className="mx-auto max-w-xl md:max-w-3xl lg:max-w-7xl px-4 md:px-8 lg:px-10">
        {/* Keep carousel clip, but pad inside so shadows aren't cut off */}
        <div ref={viewportRef} className="mt-10 overflow-hidden">
          <div className="px-1 py-6">
            <motion.div
              className="flex w-full cursor-grab touch-pan-y active:cursor-grabbing"
              style={{ x }}
              drag="x"
              dragConstraints={{
                left: -Math.max(0, count - 1) * viewportWidth,
                right: 0,
              }}
              dragElastic={0.08}
              dragMomentum={false}
              onDragStart={() => {
                draggingRef.current = true;
                animationRef.current?.stop();
              }}
              onDragEnd={(_, info) => {
                draggingRef.current = false;
                const width = viewportRef.current?.offsetWidth || 1;
                const projected = -x.get() - info.velocity.x * 0.2;
                go(Math.round(projected / width));
              }}
            >
              {data.map((item, index) => (
                <div
                  key={item.title}
                  role="tabpanel"
                  id={`timeline-slide-${index}`}
                  aria-labelledby={`timeline-stop-${index}`}
                  aria-hidden={index !== active}
                  inert={index !== active}
                  className={cn(
                    "w-full min-w-full shrink-0 select-none px-10 pb-6 text-center lg:px-20 lg:pb-10",
                    index !== active && "pointer-events-none",
                  )}
                >
                  {item.content}
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        <div className="relative z-10 mt-2 flex items-center justify-between overflow-visible py-3">
          <p className="text-sm tabular-nums text-neutral-500 dark:text-neutral-400" aria-live="polite">
            {String(active + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
          </p>
          <div className="flex gap-2 overflow-visible p-1">
            <button
              type="button"
              aria-label="Previous year"
              disabled={active === 0}
              onClick={() => go(active - 1)}
              className="flex size-11 items-center justify-center rounded-full bg-white text-neutral-800 shadow-sm transition hover:bg-neutral-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 disabled:cursor-not-allowed disabled:opacity-40 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-100 dark:hover:bg-neutral-800"
            >
              <IconArrowLeft className="size-5" />
            </button>
            <button
              type="button"
              aria-label="Next year"
              disabled={active === count - 1}
              onClick={() => go(active + 1)}
              className="flex size-11 items-center justify-center rounded-full bg-white text-neutral-800 shadow-sm transition hover:bg-neutral-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 disabled:cursor-not-allowed disabled:opacity-40 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-100 dark:hover:bg-neutral-800"
            >
              <IconArrowRight className="size-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

function TimelineStop({
  title,
  index,
  count,
  selected,
  progress,
  onSelect,
  buttonRef,
}: {
  title: string;
  index: number;
  count: number;
  selected: boolean;
  progress: MotionValue<number>;
  onSelect: () => void;
  buttonRef: (node: HTMLButtonElement | null) => void;
}) {
  const threshold = count <= 1 ? 0 : index / (count - 1);
  const fill = useTransform(progress, (value) => {
    if (count <= 1) return 1;
    const span = 1 / (count - 1);
    const start = Math.max(0, threshold - span * 0.55);
    if (value >= threshold) return 1;
    if (value <= start) return 0;
    return (value - start) / (threshold - start || 1);
  });
  const emphasis = useTransform(progress, (value) => {
    if (count <= 1) return 1;
    const span = 1 / (count - 1);
    return Math.max(0, 1 - Math.abs(value - threshold) / span);
  });
  const scale = useTransform(emphasis, [0, 1], [1, 1.35]);

  return (
    <button
      ref={buttonRef}
      id={`timeline-stop-${index}`}
      type="button"
      role="tab"
      aria-selected={selected}
      aria-controls={`timeline-slide-${index}`}
      onClick={onSelect}
      className="relative z-10 flex min-w-0 flex-1 flex-col items-center gap-3 rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500"
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white dark:bg-black">
        <motion.span style={{ scale }} className="relative block h-4 w-4">
          <span className="absolute inset-0 rounded-full border border-neutral-300 bg-neutral-200 dark:border-neutral-700 dark:bg-neutral-800" />
          <motion.span
            style={{ opacity: fill }}
            className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 shadow-[0_0_12px_rgba(99,102,241,0.75)]"
          />
        </motion.span>
      </span>
      <span className="relative px-1 text-center text-xs leading-tight font-normal sm:text-sm md:text-base">
        <span className="text-neutral-500">{title}</span>
        <motion.span
          aria-hidden
          style={{ opacity: emphasis }}
          className="absolute inset-0 text-neutral-700 dark:text-neutral-300"
        >
          {title}
        </motion.span>
      </span>
    </button>
  );
}

/* --- src/components/sections/demos/timeline-horizontal-demo.tsx --- */
const imageClassName =
  "aspect-[16/10] w-full rounded-2xl object-cover shadow-[0_0_24px_rgba(34,42,53,0.06),0_1px_1px_rgba(0,0,0,0.05),0_0_0_1px_rgba(34,42,53,0.04),0_16px_40px_rgba(47,48,55,0.08)]";

const entries = [
  {
    title: "2022",
    content: (
      <div>
        <p className="mb-6 w-full text-sm text-neutral-800 md:text-base dark:text-neutral-200">
          Started with card layouts and the first reusable interface pieces.
        </p>
        <img
          src="https://assets.aceternity.com/cards.png"
          alt="Card layouts from 2022"
          width={1200}
          height={750}
          draggable={false}
          className={imageClassName}
        />
      </div>
    ),
  },
  {
    title: "Early 2023",
    content: (
      <div>
        <p className="mb-6 w-full text-sm text-neutral-800 md:text-base dark:text-neutral-200">
          Here are some more examples of beautiful designs I built.
        </p>
        <img
          src="https://assets.aceternity.com/pro/hero-sections.png"
          alt="Hero section designs from early 2023"
          width={1200}
          height={750}
          draggable={false}
          className={imageClassName}
        />
      </div>
    ),
  },
  {
    title: "Late 2023",
    content: (
      <div>
        <p className="mb-6 w-full text-sm text-neutral-800 md:text-base dark:text-neutral-200">
          Built out feature sections and the layout patterns around them.
        </p>
        <img
          src="https://assets.aceternity.com/features-section.png"
          alt="Feature section designs from late 2023"
          width={1200}
          height={750}
          draggable={false}
          className={imageClassName}
        />
      </div>
    ),
  },
  {
    title: "2024",
    content: (
      <div>
        <p className="mb-6 w-full text-sm text-neutral-800 md:text-base dark:text-neutral-200">
          Built and launched Aceternity UI and Aceternity UI Pro from scratch
        </p>
        <img
          src="https://assets.aceternity.com/templates/startup-1.webp"
          alt="Startup template launched in 2024"
          width={1200}
          height={750}
          draggable={false}
          className={imageClassName}
        />
      </div>
    ),
  },
  {
    title: "Changelog",
    content: (
      <div>
        <p className="mb-6 w-full text-sm text-neutral-800 md:text-base dark:text-neutral-200">
          Deployed 5 new components on Aceternity today
        </p>
        <img
          src="https://assets.aceternity.com/pro/bento-grids.png"
          alt="Bento grid components from the changelog"
          width={1200}
          height={750}
          draggable={false}
          className={imageClassName}
        />
      </div>
    ),
  },
];

export default function TimelineHorizontalDemo() {
  return (
    <div className="relative w-full overflow-clip">
      <HorizontalTimeline data={entries} />
    </div>
  );
}

"use client";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { cn } from "@/src/lib/utils";
import { AppWindow, WINDOW_HEIGHT, WINDOW_WIDTH, type Surface } from "@/src/components/features/meeting-notes/components";
import { Stage, EASE_OUT } from "@/src/components/features/meeting-notes/ui";
import { projectIndexType } from "@/src/components/ui/primitives/typography";
import NoiseBackgroundDemo from "@/src/components/ui/effects/noise-background";
import { PageHeader } from "@/src/components/ui/primitives/page-header";
import { ContainerTextFlip } from "@/src/components/ui/animation/container-text-flip";

const SURFACES: {
  id: Surface;
  label: string;
  caption: string;
  project: string;
  href: string;
}[] = [
  {
    id: "record",
    label: "Urborist",
    caption:
      "One shortcut starts a recording. Parley hears both sides of any call app.",
    project: "Urborist",
    href: "/projects/productDes/urborist",
  },
  {
    id: "summary",
    label: "Roll Well",
    caption:
      "Decisions, owners, and due dates, ready before you close the call.",
    project: "Roll Well",
    href: "/projects/productDes/rollWell",
  },
  {
    id: "ask",
    label: "Pulse",
    caption:
      "Ask what was agreed. Each answer links to the second it was said.",
    project: "Pulse",
    href: "/projects/productDes/pulse",
  },
];

function SurfaceTabs({
  active,
  onChange,
  baseId,
}: {
  active: Surface;
  onChange: (surface: Surface) => void;
  baseId: string;
}) {
  const shouldReduceMotion = useReducedMotion();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [hasMoved, setHasMoved] = useState(false);

  function select(surface: Surface) {
    if (surface === active) return;
    setHasMoved(true);
    onChange(surface);
  }

  function handleKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    const last = SURFACES.length - 1;
    let next: number | null = null;
    if (event.key === "ArrowRight") next = index === last ? 0 : index + 1;
    if (event.key === "ArrowLeft") next = index === 0 ? last : index - 1;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = last;
    if (next === null) return;

    event.preventDefault();
    select(SURFACES[next].id);
    tabRefs.current[next]?.focus();
  }

  return (
    <div
      role="tablist"
      aria-label="Product design projects"
      className="flex max-w-full gap-0.5 overflow-x-auto rounded-full bg-(--m-chip) p-1 [scrollbar-width:none]"
    >
      {SURFACES.map((surface, index) => {
        const isActive = surface.id === active;
        return (
          <button
            key={surface.id}
            ref={(node) => {
              tabRefs.current[index] = node;
            }}
            id={`${baseId}-tab-${surface.id}`}
            role="tab"
            type="button"
            aria-selected={isActive}
            aria-controls={`${baseId}-panel`}
            tabIndex={isActive ? 0 : -1}
            onClick={() => select(surface.id)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            className={cn(
              "relative min-h-10 shrink-0 rounded-full px-2.5 text-[0.8125rem] font-medium sm:min-h-8 sm:px-3",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--m-ink)",
              isActive
                ? "text-(--m-ink)"
                : "text-(--m-muted) hover:text-(--m-ink)",
            )}
          >
            {isActive ? (
              <motion.span
                layoutId={`${baseId}-pill`}
                className="absolute inset-0"
                style={{ borderRadius: 9999 }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { type: "spring", duration: 0.5, bounce: 0.18 }
                }
              >
                <motion.span
                  className="absolute inset-0 rounded-full bg-(--m-card) shadow-[0_0_0_1px_var(--m-line),0_1px_2px_oklch(0_0_0/0.06)]"
                  animate={
                    hasMoved && !shouldReduceMotion
                      ? { scaleX: [1, 1.1, 1], scaleY: [1, 0.8, 1] }
                      : undefined
                  }
                  transition={{
                    duration: 0.5,
                    times: [0, 0.4, 1],
                    ease: ["easeOut", "easeInOut"],
                  }}
                />
              </motion.span>
            ) : null}
            <span className="relative">{surface.label}</span>
          </button>
        );
      })}
    </div>
  );
}

export function Hero() {
  const [active, setActive] = useState<Surface>("record");
  const baseId = useId();
  const shouldReduceMotion = useReducedMotion();
  const current = SURFACES.find((surface) => surface.id === active)!;

  return (
    <section
      aria-labelledby="parley-hero-heading"
      className="mx-auto flex max-w-6xl flex-col items-center overflow-x-clip px-4 pt-14 pb-20 sm:px-6 sm:pt-24 sm:pb-28"
    >
      <h1
        id="parley-hero-heading"
        className={cn(
          projectIndexType.title,
          projectIndexType.titleColor,
          "relative z-10 text-center",
        )}
      >
        Every project, designed <br /> for{" "}
        <ContainerTextFlip
          className="align-baseline px-2 py-0 text-[length:inherit] leading-[inherit] tracking-[inherit] font-normal text-inherit"
          textClassName="font-normal"
          words={["beauty", "usability", "functionality", "adoption"]}
        />
      </h1>
      <p
        className={cn(
          projectIndexType.paragraph,
          projectIndexType.paragraphColor,
          "relative z-10 mt-5 max-w-[46ch] text-center",
        )}
      >
        Parley records your calls on your Mac, writes the transcript on the
        device, and turns an hour of talk into five lines you will read.
      </p>
      <div className="relative z-10 mt-5">
        <NoiseBackgroundDemo
          href={current.href}
          label="View project →"
          aria-label={`View ${current.project}`}
        />
      </div>
      <div className="relative z-20 -mb-8 mt-9 flex max-w-full justify-center sm:mt-8">
        <SurfaceTabs active={active} onChange={setActive} baseId={baseId} />
      </div>
      <figure className="relative mt-5 w-full max-w-5xl">
        <PageHeader className="pointer-events-none z-0 -top-[7.5rem] left-1/2 w-max -translate-x-1/2 opacity-100 dark:from-white/70 dark:to-white/0 dark:to-70% to-90% dark:from-[-500%] md:-top-[14rem] lg:-top-[12rem] dark:opacity-100 opacity-15">
          {current.project}
        </PageHeader>
        <div
          id={`${baseId}-panel`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${active}`}
          className="relative z-10 rounded-[14px]"
        >
          <p className="sr-only">
            Parley app window, {current.label} view. {current.caption}
          </p>
          <div aria-hidden="true">
            <Stage width={WINDOW_WIDTH} height={WINDOW_HEIGHT}>
              <AppWindow surface={active} />
            </Stage>
          </div>
        </div>
        <figcaption
          aria-hidden="true"
          className="relative z-10 mt-5 flex min-h-12 justify-center text-center text-sm text-pretty text-(--m-muted) sm:min-h-6"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={current.id}
            className="max-w-[52ch]"
              initial={{
                opacity: 0,
                filter: shouldReduceMotion ? "blur(0px)" : "blur(4px)",
              }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              exit={{
                opacity: 0,
                filter: shouldReduceMotion ? "blur(0px)" : "blur(4px)",
              }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
            >
              {current.caption}
            </motion.span>
          </AnimatePresence>
        </figcaption>
      </figure>
    </section>
  );
}

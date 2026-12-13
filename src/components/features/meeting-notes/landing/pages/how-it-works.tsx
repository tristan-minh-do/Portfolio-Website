"use client";
import { text, EASE_OUT, LogoMark, logoSrc } from "@/src/components/features/meeting-notes/landing/ui";
import { cn } from "@/src/lib/utils";
import { AnimatePresence, motion, useReducedMotion, useInView } from "motion/react";
import { useRef, useState, useEffect } from "react";

import { animate } from "motion";
import { Inter } from "next/font/google";

const _inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

const STEP_MS = 4200;

const STEPS = [
  {
    heading: "Record the call",
    title: "Record",
    body: "Press ⌘⇧R, or let Parley start when your calendar says a call begins. It captures system audio and your mic, nothing else.",
  },
  {
    heading: "Ask what was decided",
    title: "Ask",
    body: "Type a question in plain words. Parley answers from the transcript and jumps you to the exact moment.",
  },
  {
    heading: "Let Parley write the follow-up",
    title: "Follow up",
    body: "The recap email, the tickets, the notes in your wiki. Drafted for you, sent only when you approve.",
  },
] as const;

const BURST_RINGS = [
  {
    rx: 68,
    ry: 46,
    start: -90,
    apps: [
      { slug: "googlemeet", color: "00897B" },
      { slug: "discord", color: "5865F2" },
      { slug: "whatsapp", color: "25D366" },
      { slug: "webex", color: "07C160" },
      { slug: "telegram", color: "26A5E4" },
      { slug: "signal", color: "3A76F0" },
    ],
  },
  {
    rx: 128,
    ry: 88,
    start: -75,
    apps: [
      { slug: "googlecalendar", color: "4285F4" },
      { slug: "gmail", color: "EA4335" },
      { slug: "linear", color: "5E6AD2" },
      { slug: "hubspot", color: "FF7A59" },
      { slug: "figma", color: "F24E1E" },
      { slug: "loom", color: "625DF5" },
      { slug: "calendly", color: "006BFF" },
      { slug: "asana", color: "F06A6A" },
      { slug: "jira", color: "0052CC" },
      { slug: "todoist", color: "E44332" },
      { slug: "airtable", color: "18BFFF" },
      { slug: "clickup", color: "7B68EE" },
    ],
  },
];

const BURST_APPS = BURST_RINGS.flatMap((ring) =>
  ring.apps.map((app, index) => {
    const angle =
      ((ring.start + (index * 360) / ring.apps.length) * Math.PI) / 180;
    return {
      ...app,
      x: Math.round(Math.cos(angle) * ring.rx),
      y: Math.round(Math.sin(angle) * ring.ry),
    };
  }),
);

function IconBurst({ active }: { active: boolean }) {
  const shouldReduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { amount: 0.5 });
  const isOpen = Boolean(shouldReduceMotion) || (active && isInView);

  return (
    <div ref={ref} className="relative size-full">
      {BURST_APPS.map((app, index) => (
        <motion.img
          key={app.slug}
          src={logoSrc(app.slug, app.color)}
          alt=""
          className="absolute top-1/2 left-1/2 -mt-2.5 -ml-2.5 size-5"
          initial={false}
          animate={
            isOpen
              ? { x: app.x, y: app.y, opacity: 1, scale: 1 }
              : { x: 0, y: 0, opacity: 0, scale: 0.4 }
          }
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : isOpen
                ? {
                    type: "spring",
                    duration: 0.7,
                    bounce: 0.25,
                    delay: 0.2 + index * 0.05,
                  }
                : { duration: 0.3, ease: EASE_OUT }
          }
        />
      ))}

      <LogoMark className="absolute top-1/2 left-1/2 z-10 size-9 -translate-1/2" />
    </div>
  );
}

const QUESTION = "What did we promise Acme by Friday?";

function AskInput({ active }: { active: boolean }) {
  const shouldReduceMotion = useReducedMotion();
  const [typed, setTyped] = useState(0);

  useEffect(() => {
    if (!active) {
      setTyped(0);
      return;
    }
    if (shouldReduceMotion) {
      setTyped(QUESTION.length);
      return;
    }
    const controls = animate(0, QUESTION.length, {
      duration: 1.6,
      delay: 0.35,
      ease: "linear",
      onUpdate: (value) => setTyped(Math.round(value)),
    });
    return () => controls.stop();
  }, [active, shouldReduceMotion]);

  return (
    <motion.div
      layout={!shouldReduceMotion}
      className={cn(
        "flex w-full items-end gap-1 rounded-xl bg-(--m-card) px-3 py-2.5 shadow-[0_0_0_1px_var(--m-line)]",
        active &&
          "shadow-[0_0_0_1px_var(--m-line-strong),0_8px_20px_-12px_oklch(0_0_0/0.18)]",
      )}
      transition={{ duration: 0.3, ease: EASE_OUT }}
    >
      <span
        className={cn(
          "min-h-6 flex-1 text-[0.8125rem] leading-6",
          typed > 0 ? "text-(--m-ink)" : "text-(--m-muted)",
          active && "min-h-12",
        )}
      >
        {typed > 0 ? QUESTION.slice(0, typed) : "Ask about any meeting…"}
        {active && typed < QUESTION.length ? (
          <span className="ml-px inline-block h-3.5 w-px translate-y-0.5 bg-(--m-ink)" />
        ) : null}
      </span>
      <span className="flex size-6 shrink-0 items-center justify-center text-(--m-muted)">
        <svg
          viewBox="0 0 16 16"
          className="size-3.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M10.5 5.5 6 10a1.4 1.4 0 0 0 2 2l5-5a2.8 2.8 0 0 0-4-4L3.8 8.2a4.2 4.2 0 0 0 6 6L14 10" />
        </svg>
      </span>
      <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-(--m-ink) text-(--m-card)">
        <svg viewBox="0 0 12 12" className="size-3" aria-hidden="true">
          <path
            d="M6 10V2M2.5 5.5 6 2l3.5 3.5"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </motion.div>
  );
}

const FOLLOW_UPS = [
  { slug: "gmail", color: "EA4335", label: "Recap email drafted" },
  { slug: "linear", color: "5E6AD2", label: "2 issues opened" },
  {
    slug: "notion",
    color: "000000",
    dark: "f3f2ef",
    label: "Notes filed in Sales",
  },
];

function FollowUp({ active }: { active: boolean }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="flex w-full flex-col gap-3">
      <div className="flex items-center gap-2 text-[0.8125rem] text-(--m-muted)">
        <motion.svg
          viewBox="0 0 16 16"
          className="size-3.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          aria-hidden="true"
          animate={
            active && !shouldReduceMotion ? { rotate: 360 } : { rotate: 0 }
          }
          transition={
            active && !shouldReduceMotion
              ? { duration: 1.4, repeat: Infinity, ease: "linear" }
              : { duration: 0.3 }
          }
        >
          <path d="M13 8a5 5 0 0 1-8.6 3.5M3 8a5 5 0 0 1 8.6-3.5M11.5 2v2.5H9M4.5 14v-2.5H7" />
        </motion.svg>
        Updating 3 sources
        <span className="ml-auto flex -space-x-1">
          {FOLLOW_UPS.map((item) => (
            <span
              key={item.slug}
              className="flex size-5 items-center justify-center rounded-md bg-(--m-card) shadow-[0_0_0_1px_var(--m-line)]"
            >
              <img
                src={logoSrc(item.slug, item.color)}
                alt=""
                className={cn("size-3", item.dark && "dark:hidden")}
              />
              {item.dark ? (
                <img
                  src={logoSrc(item.slug, item.dark)}
                  alt=""
                  className="hidden size-3 dark:block"
                />
              ) : null}
            </span>
          ))}
        </span>
      </div>
      <ul className="flex flex-col gap-1.5">
        {FOLLOW_UPS.map((item, index) => (
          <motion.li
            key={item.slug}
            className="flex items-center gap-2 rounded-lg bg-(--m-card) px-2.5 py-2 text-xs text-(--m-ink) shadow-[0_0_0_1px_var(--m-line)]"
            initial={false}
            animate={active ? { opacity: 1, y: 0 } : { opacity: 0.35, y: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.3,
              ease: EASE_OUT,
              delay: active && !shouldReduceMotion ? 0.5 + index * 0.35 : 0,
            }}
          >
            <span className="size-1.5 rounded-full bg-(--m-ink)/30" />
            {item.label}
            <motion.span
              className="ml-auto text-(--m-accent)"
              initial={false}
              animate={{ opacity: active ? 1 : 0 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.2,
                delay: active && !shouldReduceMotion ? 0.7 + index * 0.35 : 0,
              }}
            >
              <svg
                viewBox="0 0 16 16"
                className="size-3.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M3 8.5l3 3 7-7" />
              </svg>
            </motion.span>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

export function HowItWorks() {
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { amount: 0.4 });
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const cycling = inView && !paused && !shouldReduceMotion;

  useEffect(() => {
    if (!cycling) return;
    const id = window.setTimeout(
      () => setActive((current) => (current + 1) % STEPS.length),
      STEP_MS,
    );
    return () => window.clearTimeout(id);
  }, [cycling, active]);

  const visuals = [
    <IconBurst key="burst" active={active === 0} />,
    <AskInput key="ask" active={active === 1} />,
    <FollowUp key="follow" active={active === 2} />,
  ];

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      aria-labelledby="parley-steps-heading"
      className="mx-auto max-w-6xl scroll-mt-6 px-4 py-20 sm:px-6 sm:py-28"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setPaused(false);
      }}
    >
      <h2
        id="parley-steps-heading"
        className={cn(
          text.display,
          "flex flex-col text-[1.75rem] leading-[1.2] tracking-[-0.03em] sm:text-[2.375rem]",
        )}
      >
        {STEPS.map((step, index) => (
          <motion.span
            key={step.heading}
            className="text-(--m-ink)"
            initial={false}
            animate={{ opacity: index === active ? 1 : 0.3 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.3,
              ease: EASE_OUT,
            }}
          >
            {step.heading}
            <sup
              className={cn(
                "ml-1 font-sans text-[0.6875rem] font-medium tracking-normal tabular-nums sm:text-xs",
                index === active ? "text-(--m-accent)" : "text-(--m-muted)",
              )}
            >
              0{index + 1}
            </sup>
          </motion.span>
        ))}
      </h2>

      <div className="mt-12 grid gap-8 sm:mt-14 md:grid-cols-3 md:gap-4">
        {STEPS.map((step, index) => {
          const isActive = index === active;
          return (
            <button
              key={step.title}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActive(index)}
              className="group flex flex-col rounded-2xl text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--m-ink)"
            >
              <motion.div
                aria-hidden="true"
                className={cn(
                  "flex h-60 w-full items-center justify-center overflow-hidden rounded-2xl bg-(--m-panel) px-6",
                  isActive
                    ? "shadow-[0_0_0_1px_var(--m-line-strong)]"
                    : "shadow-[0_0_0_1px_var(--m-line)]",
                )}
                animate={{ scale: isActive && !shouldReduceMotion ? 1.02 : 1 }}
                transition={{ type: "spring", duration: 0.5, bounce: 0.1 }}
              >
                {visuals[index]}
              </motion.div>
              <div className="mt-6 flex flex-col gap-1.5 px-1">
                <span className="relative flex items-center gap-3">
                  <span
                    className={cn(
                      "text-xs font-medium tabular-nums",
                      isActive ? "text-(--m-accent)" : "text-(--m-muted)",
                    )}
                  >
                    0{index + 1}
                  </span>
                  <span className="relative h-px flex-1 overflow-hidden bg-(--m-line)">
                    <AnimatePresence initial={false}>
                      {isActive ? (
                        <motion.span
                          key="progress"
                          className="absolute inset-y-0 left-0 w-full origin-left bg-(--m-accent)"
                          initial={{ scaleX: 0 }}
                          animate={cycling ? { scaleX: [0, 1] } : { scaleX: 1 }}
                          exit={{
                            opacity: 0,
                            transition: {
                              duration: shouldReduceMotion ? 0 : 0.15,
                            },
                          }}
                          transition={
                            cycling
                              ? { duration: STEP_MS / 1000, ease: "linear" }
                              : {
                                  duration: shouldReduceMotion ? 0 : 0.35,
                                  ease: EASE_OUT,
                                }
                          }
                        />
                      ) : null}
                    </AnimatePresence>
                  </span>
                </span>
                <span className="mt-2 text-[0.9375rem] font-semibold text-(--m-ink)">
                  {step.title}
                </span>
                <span className="max-w-[36ch] text-sm leading-5 text-pretty text-(--m-muted)">
                  {step.body}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}

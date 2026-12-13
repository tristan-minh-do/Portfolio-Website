"use client";
import { EASE_OUT, LogoMark, Reveal, Section, SectionHeader, logoSrc } from "@/src/components/features/meeting-notes/landing/ui";
import { cn } from "@/src/lib/utils";
import { AnimatePresence, motion, useReducedMotion, useInView } from "motion/react";
import { useId, useRef, useState, useEffect, type ReactNode } from "react";
import { Avatar, SPEAKERS } from "@/src/components/features/meeting-notes/landing/components";
import { animate } from "motion";
import { Inter } from "next/font/google";

const _inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

const TILE =
  "rounded-xl bg-(--m-card) shadow-[0_0_0_1px_var(--m-line),0_1px_2px_oklch(0_0_0/0.04),0_8px_20px_-12px_oklch(0_0_0/0.12)]";

const BLUR_SWAP = {
  initial: { opacity: 0, filter: "blur(4px)" },
  animate: { opacity: 1, filter: "blur(0px)" },
  exit: { opacity: 0, filter: "blur(4px)" },
  transition: { duration: 0.3, ease: EASE_OUT },
} as const;

function useRunning() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.5 });
  const shouldReduceMotion = useReducedMotion();
  return {
    ref,
    run: inView && !shouldReduceMotion,
    still: inView && Boolean(shouldReduceMotion),
  };
}

function useStep(count: number, ms: number, run: boolean) {
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (!run) return;
    const id = window.setTimeout(
      () => setStep((current) => (current + 1) % count),
      ms,
    );
    return () => window.clearTimeout(id);
  }, [run, step, count, ms]);
  return step;
}

/* Quick record: a close crop of the Mac keyboard with the shortcut keys */

const KEY_UNIT = 30;
const PRESS_LOOP = 3.4;

type KeySpec = {
  label: string;
  symbol?: string;
  width?: number;
  press?: number;
};

const KEY_ROWS: KeySpec[][] = [
  [
    { label: "tab", width: 1.5 },
    { label: "Q" },
    { label: "W" },
    { label: "E" },
    { label: "R", press: 0.32 },
    { label: "T" },
    { label: "Y" },
    { label: "U" },
    { label: "I" },
  ],
  [
    { label: "caps", width: 1.8 },
    { label: "A" },
    { label: "S" },
    { label: "D" },
    { label: "F" },
    { label: "G" },
    { label: "H" },
    { label: "J" },
  ],
  [
    { label: "shift", symbol: "⇧", width: 2.3, press: 0.22 },
    { label: "Z" },
    { label: "X" },
    { label: "C" },
    { label: "V" },
    { label: "B" },
    { label: "N" },
  ],
  [
    { label: "fn" },
    { label: "control", symbol: "⌃" },
    { label: "option", symbol: "⌥" },
    { label: "command", symbol: "⌘", width: 1.3, press: 0.12 },
    { label: "", width: 5 },
  ],
];

function pressFrames(start: number) {
  return [0, start, start + 0.03, 0.68, 0.72, 1];
}

function Key({ spec, run }: { spec: KeySpec; run: boolean }) {
  const isShortcut = spec.press !== undefined;
  const isModifier = spec.label.length > 1;
  const times = isShortcut ? pressFrames(spec.press!) : undefined;

  return (
    <motion.div
      className={cn(
        "relative flex shrink-0 rounded-[5px] bg-(--m-card) font-medium",
        "shadow-[0_1px_0_var(--m-line-strong),0_0_0_0.5px_var(--m-line),inset_0_1px_0_oklch(1_0_0/0.9)] dark:shadow-[0_1px_0_oklch(0_0_0/0.5),0_0_0_0.5px_var(--m-line),inset_0_1px_0_oklch(1_0_0/0.06)]",
        isModifier
          ? "flex-col items-start justify-between px-1 py-[3px] text-[7px] leading-none"
          : "items-center justify-center text-[11px]",
        isShortcut ? "text-(--m-accent)" : "text-(--m-ink)/70",
      )}
      style={{
        width: (spec.width ?? 1) * KEY_UNIT + ((spec.width ?? 1) - 1) * 3,
        height: KEY_UNIT,
      }}
      animate={isShortcut && run ? { y: [0, 0, 1.5, 1.5, 0, 0] } : { y: 0 }}
      transition={
        isShortcut && run
          ? { duration: PRESS_LOOP, times, repeat: Infinity, ease: "easeOut" }
          : { duration: 0.2 }
      }
    >
      {isShortcut ? (
        <motion.span
          className="absolute inset-0 rounded-[5px] bg-(--m-accent)/10 shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--m-accent)_45%,transparent)]"
          initial={{ opacity: 0.6 }}
          animate={
            run ? { opacity: [0.6, 0.6, 1, 1, 0.6, 0.6] } : { opacity: 1 }
          }
          transition={
            run
              ? { duration: PRESS_LOOP, times, repeat: Infinity }
              : { duration: 0.2 }
          }
        />
      ) : null}
      {isModifier ? (
        <>
          <span className="relative self-end text-[9px]">{spec.symbol}</span>
          <span className="relative">{spec.label}</span>
        </>
      ) : (
        <span className="relative">{spec.label}</span>
      )}
    </motion.div>
  );
}

function ShortcutKeyboard() {
  const { ref, run, still } = useRunning();

  return (
    <div ref={ref} className="relative w-full max-w-[18rem] pt-9">
      <div className="[mask-image:linear-gradient(to_right,black_55%,transparent_96%)]">
        <div className="flex w-max flex-col gap-[3px] rounded-[12px] bg-(--m-ink)/7 p-1 shadow-[inset_0_0_0_1px_var(--m-line)]">
          {KEY_ROWS.map((row, index) => (
            <div key={index} className="flex gap-[3px]">
              {row.map((spec, keyIndex) => (
                <Key key={keyIndex} spec={spec} run={run} />
              ))}
            </div>
          ))}
        </div>
      </div>
      <motion.div
        className={cn(
          TILE,
          "absolute top-0 right-0 flex items-center gap-1.5 rounded-full py-1 pr-2.5 pl-2",
        )}
        initial={{ opacity: 0 }}
        animate={
          run
            ? {
                opacity: [0, 0, 1, 1, 0, 0],
                scale: [0.94, 0.94, 1, 1, 0.97, 0.94],
              }
            : { opacity: still ? 1 : 0 }
        }
        transition={
          run
            ? {
                duration: PRESS_LOOP,
                times: [0, 0.36, 0.44, 0.9, 0.96, 1],
                repeat: Infinity,
              }
            : { duration: still ? 0 : 0.2 }
        }
      >
        <LogoMark className="size-3.5 text-(--m-accent)" />
        <span className="text-[0.6875rem] font-medium text-(--m-ink)">
          Recording
        </span>
        <span className="text-[0.6875rem] text-(--m-muted) tabular-nums">
          0:01
        </span>
      </motion.div>
    </div>
  );
}

/* Any call app: detects which app has the call */

const CALL_APPS = [
  { slug: "googlemeet", color: "00897B", label: "Google Meet" },
  { slug: "webex", color: "07C160", label: "Webex" },
  { slug: "discord", color: "5865F2", label: "Discord" },
  { slug: "whatsapp", color: "25D366", label: "WhatsApp" },
  { slug: "signal", color: "3A76F0", label: "Signal" },
  { slug: "telegram", color: "26A5E4", label: "Telegram" },
];

const WAVE = [
  0.35, 0.6, 0.9, 0.5, 0.75, 1, 0.55, 0.3, 0.65, 0.85, 0.45, 0.7, 0.95, 0.5,
  0.35, 0.8, 0.6, 0.4, 0.7, 0.9, 0.45, 0.6, 0.3, 0.5,
];

function CallDetect() {
  const { ref, run } = useRunning();
  const step = useStep(CALL_APPS.length, 1800, run);
  const layoutId = useId();
  const app = CALL_APPS[step];

  return (
    <div ref={ref} className={cn(TILE, "flex w-60 flex-col gap-3 p-3")}>
      <div className="flex items-center gap-2.5">
        <span className="relative flex size-8 items-center justify-center rounded-lg bg-(--m-ink)/5">
          <AnimatePresence initial={false} mode="popLayout">
            <motion.img
              key={app.slug}
              src={logoSrc(app.slug, app.color)}
              alt=""
              className="size-4"
              {...BLUR_SWAP}
            />
          </AnimatePresence>
        </span>
        <div className="flex min-w-0 flex-1 flex-col">
          <span className="text-[0.6875rem] text-(--m-muted)">
            Call detected
          </span>
          <span className="relative h-4 text-xs font-medium text-(--m-ink)">
            <AnimatePresence initial={false} mode="popLayout">
              <motion.span
                key={app.slug}
                className="absolute inset-0"
                {...BLUR_SWAP}
              >
                {app.label}
              </motion.span>
            </AnimatePresence>
          </span>
        </div>
        <span className="flex items-center gap-1 rounded-full bg-(--m-accent)/10 px-1.5 py-0.5 text-[0.625rem] font-medium text-(--m-accent)">
          <span className="size-1.5 rounded-full bg-(--m-accent)" />
          Live
        </span>
      </div>

      <div className="flex h-7 items-center justify-between px-0.5">
        {WAVE.map((height, index) => (
          <motion.span
            key={index}
            className="h-full w-[3px] origin-center rounded-full bg-(--m-ink)/25"
            initial={{ scaleY: height * 0.6 }}
            animate={
              run
                ? {
                    scaleY: [height * 0.6, height, height * 0.35, height * 0.6],
                  }
                : { scaleY: height * 0.6 }
            }
            transition={
              run
                ? {
                    duration: 1.1 + (index % 5) * 0.18,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }
                : { duration: 0.3 }
            }
          />
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-(--m-line) pt-2.5">
        {CALL_APPS.map((item, index) => {
          const isActive = index === step;
          return (
            <span
              key={item.slug}
              className="relative flex size-7 items-center justify-center"
            >
              {isActive ? (
                <motion.span
                  layoutId={layoutId}
                  className="absolute inset-0 rounded-md bg-(--m-ink)/6 shadow-[inset_0_0_0_1px_var(--m-line)]"
                  transition={{ type: "spring", duration: 0.45, bounce: 0.15 }}
                />
              ) : null}
              <motion.img
                src={logoSrc(item.slug, item.color)}
                alt=""
                className="relative size-3.5"
                animate={{
                  opacity: isActive ? 1 : 0.35,
                  filter: isActive ? "grayscale(0)" : "grayscale(1)",
                }}
                transition={{ duration: 0.3 }}
              />
            </span>
          );
        })}
      </div>
    </div>
  );
}

/* Knows who said what: speaker labels resolve to real names */

const SEGMENTS: { who: "dana" | "priya" | "sam"; width: number }[] = [
  { who: "dana", width: 18 },
  { who: "priya", width: 11 },
  { who: "dana", width: 9 },
  { who: "sam", width: 20 },
  { who: "priya", width: 14 },
  { who: "dana", width: 12 },
  { who: "sam", width: 16 },
];

const DIARIZED = [
  { who: "dana" as const, lines: [78, 46] },
  { who: "priya" as const, lines: [64] },
  { who: "sam" as const, lines: [86, 38] },
];

function SpeakerMatch() {
  const { ref, run, still } = useRunning();
  const step = useStep(6, 950, run);
  const resolved = still ? DIARIZED.length : Math.min(step, 3);

  return (
    <div ref={ref} className={cn(TILE, "flex w-64 flex-col gap-3 p-3")}>
      <div className="flex h-1.5 gap-0.5 overflow-hidden rounded-full">
        {SEGMENTS.map((segment, index) => {
          const speakerIndex = DIARIZED.findIndex(
            (row) => row.who === segment.who,
          );
          const isNamed = speakerIndex < resolved;
          return (
            <span
              key={index}
              className="relative h-full bg-(--m-ink)/14"
              style={{ flexGrow: segment.width }}
            >
              <motion.span
                className="absolute inset-0"
                style={{ backgroundColor: SPEAKERS[segment.who].color }}
                initial={false}
                animate={{ opacity: isNamed ? 1 : 0 }}
                transition={{ duration: 0.4, ease: EASE_OUT }}
              />
            </span>
          );
        })}
      </div>

      <ul className="flex flex-col gap-2.5">
        {DIARIZED.map((row, index) => {
          const isNamed = index < resolved;
          return (
            <li key={row.who} className="flex gap-2">
              <span className="relative size-[18px] shrink-0">
                <AnimatePresence initial={false}>
                  {isNamed ? (
                    <motion.span
                      key="avatar"
                      className="absolute inset-0"
                      {...BLUR_SWAP}
                    >
                      <Avatar who={row.who} size={18} />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="unknown"
                      className="absolute inset-0 flex items-center justify-center rounded-full bg-(--m-ink)/8 text-[0.5625rem] font-medium text-(--m-muted)"
                      {...BLUR_SWAP}
                    >
                      {index + 1}
                    </motion.span>
                  )}
                </AnimatePresence>
              </span>
              <div className="flex flex-1 flex-col gap-1.5 pt-0.5">
                <span className="relative h-3.5 text-[0.6875rem] leading-3.5 font-medium">
                  <AnimatePresence initial={false} mode="popLayout">
                    <motion.span
                      key={isNamed ? "name" : "speaker"}
                      className={cn(
                        "absolute inset-0",
                        isNamed ? "text-(--m-ink)" : "text-(--m-muted)",
                      )}
                      {...BLUR_SWAP}
                    >
                      {isNamed
                        ? SPEAKERS[row.who].name
                        : `Speaker ${index + 1}`}
                    </motion.span>
                  </AnimatePresence>
                </span>
                {row.lines.map((width) => (
                  <span
                    key={width}
                    className="h-1.5 rounded-full bg-(--m-ink)/8"
                    style={{ width: `${width}%` }}
                  />
                ))}
              </div>
            </li>
          );
        })}
      </ul>

      <motion.div
        className="flex items-center gap-1.5 border-t border-(--m-line) pt-2.5 text-[0.6875rem] text-(--m-muted)"
        initial={false}
        animate={{ opacity: resolved === DIARIZED.length ? 1 : 0.4 }}
        transition={{ duration: 0.3 }}
      >
        <svg
          viewBox="0 0 16 16"
          className="size-3.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M3 4.5h10v8.5H3zM3 7h10M6 2.5v3M10 2.5v3" />
        </svg>
        Matched to &ldquo;Pricing review&rdquo; invite
      </motion.div>
    </div>
  );
}

/* Action items: tasks check off one after another */

const TASKS = [
  {
    text: "Send Acme the revised quote",
    who: "dana" as const,
    due: "Fri",
    at: "14:19",
  },
  {
    text: "Share pricing model v3",
    who: "priya" as const,
    due: "Thu",
    at: "22:40",
  },
  {
    text: "Book the design review",
    who: "sam" as const,
    due: "Mon",
    at: "31:05",
  },
];

function ActionItems() {
  const { ref, run, still } = useRunning();
  const step = useStep(6, 1000, run);
  const done = still ? 1 : Math.min(step, TASKS.length);

  return (
    <div ref={ref} className={cn(TILE, "flex w-64 flex-col p-1.5")}>
      <div className="flex items-center justify-between px-2 pt-1 pb-2 text-[0.6875rem]">
        <span className="font-medium text-(--m-ink)">Action items</span>
        <span className="text-(--m-muted) tabular-nums">
          {done} of {TASKS.length} done
        </span>
      </div>
      <ul className="flex flex-col">
        {TASKS.map((task, index) => {
          const isDone = index < done;
          return (
            <li
              key={task.text}
              className="flex gap-2 rounded-lg px-2 py-2 odd:bg-(--m-ink)/[0.025]"
            >
              <span className="relative mt-px flex size-3.5 shrink-0 items-center justify-center rounded-[4px] shadow-[inset_0_0_0_1.5px_var(--m-line-strong)]">
                <motion.span
                  className="absolute inset-0 rounded-[4px] bg-(--m-accent)"
                  initial={false}
                  animate={{
                    opacity: isDone ? 1 : 0,
                    scale: isDone ? 1 : 0.6,
                  }}
                  transition={{ type: "spring", duration: 0.3, bounce: 0.3 }}
                />
                <svg
                  viewBox="0 0 12 12"
                  className="relative size-2.5 text-white"
                  fill="none"
                  aria-hidden="true"
                >
                  <motion.path
                    d="M2.5 6.2 5 8.5l4.5-5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={false}
                    animate={{ pathLength: isDone ? 1 : 0 }}
                    transition={{ duration: 0.25, ease: EASE_OUT }}
                  />
                </svg>
              </span>
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <span className="relative w-fit text-xs leading-4 font-medium">
                  <motion.span
                    initial={false}
                    animate={{ opacity: isDone ? 0.45 : 1 }}
                    className="text-(--m-ink)"
                  >
                    {task.text}
                  </motion.span>
                  <motion.span
                    className="absolute inset-x-0 top-1/2 h-px origin-left bg-(--m-ink)/45"
                    initial={false}
                    animate={{ scaleX: isDone ? 1 : 0 }}
                    transition={{ duration: 0.3, ease: EASE_OUT, delay: 0.08 }}
                  />
                </span>
                <span className="flex items-center gap-1.5 text-[0.6875rem] text-(--m-muted)">
                  <Avatar who={task.who} size={14} />
                  {SPEAKERS[task.who].name.split(" ")[0]} · due {task.due}
                  <span className="ml-auto rounded-full bg-(--m-accent)/10 px-1.5 text-[0.625rem] font-medium text-(--m-accent) tabular-nums">
                    {task.at}
                  </span>
                </span>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* Private by default: audio moves toward the cloud and stops at the Mac */

const PACKETS = [0, 1, 2];

function LocalOnly() {
  const { ref, run } = useRunning();

  return (
    <div ref={ref} className="flex w-64 flex-col items-center gap-4">
      <div className="flex w-full items-center">
        <div className="flex flex-col items-center gap-1.5">
          <span
            className={cn(TILE, "flex size-14 items-center justify-center")}
          >
            <svg
              viewBox="0 0 24 24"
              className="size-7 text-(--m-ink)"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="4" y="5" width="16" height="11" rx="1.5" />
              <path d="M2 19h20" strokeLinecap="round" />
            </svg>
          </span>
          <span className="text-[0.6875rem] font-medium text-(--m-ink)">
            This Mac
          </span>
        </div>

        <div className="relative mb-5 h-6 flex-1">
          <span className="absolute inset-x-1 top-1/2 border-t border-dashed border-(--m-line-strong)" />
          {PACKETS.map((packet) => (
            <motion.span
              key={packet}
              className="absolute top-1/2 left-1 size-1.5 -translate-y-1/2 rounded-full bg-(--m-accent)"
              initial={{ x: 0, opacity: 0 }}
              animate={
                run
                  ? { x: [0, 54], opacity: [0, 1, 1, 0], scale: [1, 1, 1, 0.4] }
                  : { x: 0, opacity: 0 }
              }
              transition={
                run
                  ? {
                      duration: 1.6,
                      delay: packet * 0.53,
                      repeat: Infinity,
                      ease: "easeOut",
                      times: [0, 0.2, 0.75, 1],
                    }
                  : { duration: 0.2 }
              }
            />
          ))}
          <span
            className={cn(
              TILE,
              "absolute top-1/2 left-1/2 flex size-6 -translate-1/2 items-center justify-center rounded-full",
            )}
          >
            <svg
              viewBox="0 0 16 16"
              className="size-3 text-(--m-accent)"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              aria-hidden="true"
            >
              <rect x="3.5" y="7" width="9" height="6.5" rx="1.5" />
              <path d="M5.5 7V5.5a2.5 2.5 0 0 1 5 0V7" />
            </svg>
          </span>
        </div>

        <div className="flex flex-col items-center gap-1.5">
          <span className="flex size-14 items-center justify-center rounded-xl border border-dashed border-(--m-line-strong)">
            <svg
              viewBox="0 0 24 24"
              className="size-7 text-(--m-muted)/60"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M7 18h10.5a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.4 9.1 4.5 4.5 0 0 0 7 18z" />
              <path d="M4 4l16 16" />
            </svg>
          </span>
          <span className="text-[0.6875rem] text-(--m-muted)">Cloud</span>
        </div>
      </div>

      <div
        className={cn(
          TILE,
          "flex w-full items-center justify-between px-3 py-2 text-[0.6875rem] tabular-nums",
        )}
      >
        <span className="text-(--m-muted)">Sent this month</span>
        <span className="font-medium text-(--m-ink)">0 bytes</span>
      </div>
    </div>
  );
}

/* Instant search: the query types in and matches appear */

const QUERY = "churn number";

const MATCHES = [
  {
    title: "Q3 churn review",
    date: "Aug 14",
    before: "net revenue ",
    match: "churn",
    after: " landed at 3.1%",
  },
  {
    title: "Board prep",
    date: "Jul 29",
    before: "lead with the ",
    match: "churn number",
    after: " first",
  },
  {
    title: "Pricing review",
    date: "Sep 22",
    before: "",
    match: "churn",
    after: " has to stay under 4%",
  },
];

function SearchResults() {
  const { ref, run, still } = useRunning();
  const [typed, setTyped] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    if (!run) return;
    setTyped(0);
    setShowResults(false);
    let resetId = 0;
    const controls = animate(0, QUERY.length, {
      duration: 1,
      delay: 0.4,
      ease: "linear",
      onUpdate: (value) => setTyped(Math.round(value)),
      onComplete: () => {
        setShowResults(true);
        resetId = window.setTimeout(() => setCycle((c) => c + 1), 3200);
      },
    });
    return () => {
      controls.stop();
      window.clearTimeout(resetId);
    };
  }, [run, cycle]);

  const query = still ? QUERY : QUERY.slice(0, typed);
  const visible = still || showResults;

  return (
    <div ref={ref} className={cn(TILE, "flex w-64 flex-col gap-1 p-1.5")}>
      <div className="flex items-center gap-2 rounded-lg bg-(--m-ink)/4 px-2.5 py-2">
        <svg
          viewBox="0 0 16 16"
          className="size-3.5 shrink-0 text-(--m-muted)"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <circle cx="7" cy="7" r="4.5" />
          <path d="M14 14l-3.5-3.5" strokeLinecap="round" />
        </svg>
        <span className="flex h-4 flex-1 items-center text-xs text-(--m-ink)">
          {query}
          {!visible ? <span className="ml-px h-3.5 w-px bg-(--m-ink)" /> : null}
        </span>
        <span className="rounded-[4px] bg-(--m-card) px-1 py-px text-[0.625rem] font-medium text-(--m-muted) shadow-[0_0_0_1px_var(--m-line)]">
          ⌘K
        </span>
      </div>

      <ul className="flex flex-col">
        {MATCHES.map((result, index) => (
          <motion.li
            key={result.title}
            className="flex flex-col gap-0.5 rounded-md px-2 py-1.5 first:bg-(--m-ink)/4"
            initial={false}
            animate={
              visible
                ? { opacity: 1, filter: "blur(0px)" }
                : { opacity: 0, filter: "blur(3px)" }
            }
            transition={{
              duration: 0.3,
              ease: EASE_OUT,
              delay: visible ? index * 0.06 : 0,
            }}
          >
            <span className="flex items-baseline gap-1.5 text-[0.6875rem]">
              <span className="font-medium text-(--m-ink)">{result.title}</span>
              <span className="text-(--m-muted)">{result.date}</span>
            </span>
            <span className="truncate text-[0.6875rem] text-(--m-muted)">
              {result.before}
              <mark className="rounded-[3px] bg-(--m-accent)/15 px-0.5 text-(--m-ink)">
                {result.match}
              </mark>
              {result.after}
            </span>
          </motion.li>
        ))}
      </ul>

      <motion.p
        className="px-2 pt-0.5 pb-1 text-[0.625rem] text-(--m-muted) tabular-nums"
        initial={false}
        animate={{ opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.3, delay: visible ? 0.2 : 0 }}
      >
        38 meetings · 0.2 seconds
      </motion.p>
    </div>
  );
}

const FEATURES: { title: string; body: string; visual: ReactNode }[] = [
  {
    title: "Quick record",
    body: "Start from any app with one shortcut. No window to find.",
    visual: <ShortcutKeyboard />,
  },
  {
    title: "Any call app",
    body: "Zoom, Meet, Webex, Discord, or a phone on speaker. If your Mac hears it, Parley does too.",
    visual: <CallDetect />,
  },
  {
    title: "Knows who said what",
    body: "Voices are matched to your calendar invite, so names are right the first time.",
    visual: <SpeakerMatch />,
  },
  {
    title: "Action items with owners",
    body: "Every task gets a person, a date, and a link to the moment it was assigned.",
    visual: <ActionItems />,
  },
  {
    title: "Private by default",
    body: "Audio and transcripts stay on your Mac. Nothing uploads unless you share it.",
    visual: <LocalOnly />,
  },
  {
    title: "Instant search",
    body: "Find a number, a name, or a promise across every call you have recorded.",
    visual: <SearchResults />,
  },
];

export function Features() {
  return (
    <Section id="features" labelledBy="parley-bento-heading">
      <SectionHeader
        id="parley-bento-heading"
        title={
          <>
            Notes that get more useful
            <br className="max-sm:hidden" /> every time you meet.
          </>
        }
        lede="Fully local. Ready when the call ends. Quiet the rest of the time."
      />
      <ul className="mt-14 grid gap-3 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((feature, index) => (
          <li key={feature.title}>
            <Reveal delay={(index % 3) * 0.06} className="h-full">
              <article className="flex h-full min-h-[23rem] flex-col overflow-hidden rounded-2xl bg-(--m-panel) p-6">
                <div
                  aria-hidden="true"
                  className="flex flex-1 items-center justify-center pb-6"
                >
                  {feature.visual}
                </div>
                <h3 className="type-h3 text-(--m-ink)">
                  {feature.title}
                </h3>
                <p className="type-caption mt-1.5 max-w-[34ch] text-(--m-muted)">
                  {feature.body}
                </p>
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}

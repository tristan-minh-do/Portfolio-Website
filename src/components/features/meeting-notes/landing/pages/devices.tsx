"use client";
import { EASE_OUT, Section, SectionHeader } from "@/src/components/features/meeting-notes/landing/ui";

import { motion, useReducedMotion, type Variants } from "motion/react";
import { type ReactNode } from "react";
import { Avatar } from "@/src/components/features/meeting-notes/landing/components";

import { Inter } from "next/font/google";

const _inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

const LID_EASE = [0.901, 0.016, 0, 1.032] as const;

const SCREEN: Variants = {
  closed: { opacity: 0, filter: "blur(8px)" },
  open: { opacity: 1, filter: "blur(0px)" },
};

const LINK =
  "rounded-sm text-(--m-ink) underline decoration-(--m-line-strong) underline-offset-2 hover:decoration-(--m-ink) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--m-ink)";

function Screen({
  children,
  delay,
  instant,
}: {
  children: ReactNode;
  delay: number;
  instant: boolean;
}) {
  return (
    <motion.div
      variants={SCREEN}
      transition={
        instant ? { duration: 0 } : { duration: 0.35, ease: "easeOut", delay }
      }
      className="absolute inset-0"
    >
      {children}
    </motion.div>
  );
}

function RecordingDot({ instant }: { instant: boolean }) {
  return (
    <motion.span
      className="size-1.5 rounded-full bg-[#ff453a]"
      animate={instant ? undefined : { opacity: [1, 0.35, 1] }}
      transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}

const WAVE = [4, 8, 5, 10, 7, 12, 6, 9, 4, 7, 11, 5];

function MacScreen({ instant }: { instant: boolean }) {
  return (
    <div className="absolute inset-0 bg-linear-to-br from-neutral-200 to-neutral-300 dark:from-neutral-800 dark:to-neutral-950">
      <div className="flex h-4 items-center justify-between bg-white/60 px-2.5 text-[7px] font-medium text-neutral-700 dark:bg-black/40 dark:text-neutral-300">
        <span className="flex gap-2.5">
          <span className="font-semibold">Parley</span>
          <span>File</span>
          <span>Edit</span>
          <span>View</span>
        </span>
        <span className="flex items-center gap-2">
          <span className="flex items-center gap-1">
            <span className="size-1 rounded-full bg-[#ff453a]" />
            12:48
          </span>
          <span>Tue 9:41 AM</span>
        </span>
      </div>

      <div className="absolute inset-x-5 top-6 overflow-hidden rounded-md bg-(--m-win) shadow-[0_0_0_1px_var(--m-win-line),0_8px_20px_-8px_oklch(0_0_0/0.25)]">
        <div className="flex items-center gap-1 border-b border-(--m-win-line) px-2 py-1.5">
          <span className="size-1.5 rounded-full bg-[#ff5f57]" />
          <span className="size-1.5 rounded-full bg-[#febc2e]" />
          <span className="size-1.5 rounded-full bg-[#28c840]" />
          <span className="ml-2 text-[7px] font-medium text-(--m-ink)">
            Weekly pricing review
          </span>
          <span className="ml-auto text-[6.5px] text-(--m-muted)">
            Google Meet
          </span>
        </div>
        <div className="grid grid-cols-2 gap-1 p-1">
          {(["dana", "priya", "sam", "you"] as const).map((who) => (
            <div
              key={who}
              className="flex h-9 items-center justify-center rounded-[3px] bg-(--m-panel)"
            >
              <Avatar who={who} size={20} />
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full bg-neutral-950 p-1 text-[8.5px] font-medium text-white shadow-[0_0_0_1px_oklch(1_0_0/0.08),0_10px_24px_-8px_oklch(0_0_0/0.5)]">
        <span className="flex items-center gap-1.5 rounded-full bg-white/10 px-2 py-1">
          <RecordingDot instant={instant} />
          12:48
          <span className="flex h-3 items-center gap-px">
            {WAVE.map((height, index) => (
              <span
                key={index}
                className="w-px rounded-full bg-white/70"
                style={{ height }}
              />
            ))}
          </span>
        </span>
        <span className="rounded-full bg-white/10 px-2 py-1">Pause</span>
        <span className="rounded-full bg-white px-2.5 py-1 text-neutral-950">
          Stop
        </span>
      </div>
    </div>
  );
}

function MacBook({ instant }: { instant: boolean }) {
  return (
    <div className="absolute top-1/2 left-1/2 w-[316px] -translate-1/2 perspective-distant">
      <motion.div
        style={{ transformOrigin: "bottom" }}
        variants={{ closed: { rotateX: -70 }, open: { rotateX: 0 } }}
        transition={instant ? { duration: 0 } : { duration: 1, ease: LID_EASE }}
        className="mx-auto h-[188px] w-[90%] rounded-t-xl bg-neutral-100 p-1.5 shadow-sm ring-1 shadow-black/10 ring-black/10 dark:bg-neutral-800 dark:shadow-white/5 dark:ring-white/10"
      >
        <div className="relative h-full w-full overflow-hidden rounded-t-lg rounded-b-sm bg-white dark:bg-neutral-900">
          <Screen delay={0.55} instant={instant}>
            <MacScreen instant={instant} />
          </Screen>
        </div>
      </motion.div>
      <div className="relative h-4 w-full rounded-t-md rounded-b-3xl bg-linear-to-b from-neutral-100 to-neutral-300 shadow-[0px_1px_0px_0px_var(--color-neutral-200)_inset] dark:from-neutral-700 dark:to-neutral-900 dark:shadow-[0px_1px_0px_0px_var(--color-neutral-600)_inset]">
        <div className="absolute inset-x-0 top-0 mx-auto h-2 w-14 rounded-b-sm bg-neutral-400 shadow-[0px_-1px_0px_0px_var(--color-neutral-300)_inset] dark:bg-neutral-600 dark:shadow-[0px_-1px_0px_0px_var(--color-neutral-500)_inset]" />
      </div>
    </div>
  );
}

const SIDE_BUTTON =
  "bg-neutral-300 shadow-[0px_0px_1px_0px_var(--color-neutral-400)] dark:bg-neutral-600 dark:shadow-[0px_0px_1px_0px_var(--color-neutral-500)]";

function PhoneScreen({ instant }: { instant: boolean }) {
  return (
    <div className="absolute inset-0 bg-(--m-win)">
      <div className="flex items-center justify-between px-6 pt-3 text-[9px] font-semibold text-(--m-ink)">
        <span>9:41</span>
        <span className="flex items-center gap-1">
          <span className="h-1.5 w-3 rounded-[2px] bg-(--m-ink)" />
        </span>
      </div>
      <div className="absolute top-2 left-1/2 flex h-5 w-[76px] -translate-x-1/2 items-center justify-between rounded-full bg-black px-2 text-[7.5px] font-medium text-white">
        <RecordingDot instant={instant} />
        <span>12:48</span>
      </div>

      <div className="flex flex-col gap-3 px-4 pt-6">
        <div>
          <p className="text-[8.5px] text-(--m-muted)">Tuesday, Sep 22</p>
          <p className="mt-0.5 text-[15px] font-semibold tracking-[-0.02em] text-(--m-ink)">
            Pricing review
          </p>
          <div className="mt-1.5 flex items-center gap-1.5">
            <span className="flex -space-x-1">
              {(["dana", "priya", "sam"] as const).map((who) => (
                <Avatar
                  key={who}
                  who={who}
                  size={14}
                  className="ring-1 ring-(--m-win)"
                />
              ))}
            </span>
            <span className="rounded-full bg-(--m-accent)/12 px-1.5 py-0.5 text-[7.5px] font-medium text-(--m-accent)">
              Summary ready
            </span>
          </div>
        </div>

        <p className="text-[9px] leading-[1.45] text-(--m-ink)">
          The team agreed to cut the Teams price to hit renewals without losing
          margin.
        </p>

        <div>
          <p className="text-[7.5px] font-semibold tracking-[0.08em] text-(--m-muted) uppercase">
            Decisions
          </p>
          <ul className="mt-1.5 flex flex-col gap-1.5 text-[8.5px] text-(--m-ink)">
            {[
              "Teams plan moves to $14 per seat",
              "Current customers keep their price",
              "Pricing page ships after the Acme deal",
            ].map((item) => (
              <li key={item} className="flex gap-1.5">
                <span className="mt-[5px] size-1 shrink-0 rounded-full bg-(--m-muted)" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-[7.5px] font-semibold tracking-[0.08em] text-(--m-muted) uppercase">
            Action items
          </p>
          <ul className="mt-1.5 flex flex-col gap-1 text-[8.5px] text-(--m-ink)">
            {[
              { text: "Send Acme the revised quote", who: "dana" as const },
              { text: "Rerun churn model at $14", who: "priya" as const },
              { text: "Update pricing page copy", who: "you" as const },
            ].map((item) => (
              <li
                key={item.text}
                className="flex items-center gap-2 rounded-md bg-(--m-panel) px-2 py-1.5"
              >
                <span className="size-2.5 rounded-[3px] shadow-[inset_0_0_0_1px_var(--m-line-strong)]" />
                <span className="flex-1">{item.text}</span>
                <Avatar who={item.who} size={12} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function IPhone({ instant }: { instant: boolean }) {
  return (
    <motion.div
      variants={{ closed: { y: 36 }, open: { y: 0 } }}
      transition={instant ? { duration: 0 } : { duration: 0.9, ease: EASE_OUT }}
      className="absolute top-10 left-1/2 w-[210px] -translate-x-1/2"
    >
      <div className="absolute top-24 -left-[3px] flex flex-col gap-3">
        <div className={`h-5 w-[3px] rounded-l-sm ${SIDE_BUTTON}`} />
        <div className={`h-9 w-[3px] rounded-l-sm ${SIDE_BUTTON}`} />
        <div className={`h-9 w-[3px] rounded-l-sm ${SIDE_BUTTON}`} />
      </div>
      <div className="absolute top-32 -right-[3px]">
        <div className={`h-14 w-[3px] rounded-r-sm ${SIDE_BUTTON}`} />
      </div>
      <div className="rounded-[2.5rem] bg-neutral-100 p-1.5 shadow-sm ring-1 shadow-black/10 ring-black/10 dark:bg-neutral-800 dark:shadow-white/5 dark:ring-white/10">
        <div className="relative h-[430px] w-full overflow-hidden rounded-[2.125rem] bg-white dark:bg-neutral-900">
          <Screen delay={0.35} instant={instant}>
            <PhoneScreen instant={instant} />
          </Screen>
        </div>
      </div>
    </motion.div>
  );
}

const TRANSCRIPT = [
  {
    who: "dana" as const,
    time: "14:02",
    text: "If we land at fourteen, Acme renews this quarter.",
  },
  {
    who: "priya" as const,
    time: "14:10",
    text: "Churn model says we keep margin above forty percent.",
    marked: true,
  },
  {
    who: "sam" as const,
    time: "14:19",
    text: "Then let's call it. Fourteen per seat, billed yearly.",
  },
  {
    who: "dana" as const,
    time: "14:26",
    text: "I'll send the revised quote tonight.",
  },
];

function TabletScreen({ instant }: { instant: boolean }) {
  return (
    <div className="absolute inset-0 bg-(--m-win)">
      <div className="flex items-center justify-between border-b border-(--m-win-line) px-4 py-2.5">
        <div>
          <p className="text-[10px] font-semibold text-(--m-ink)">
            Pricing review
          </p>
          <p className="text-[7.5px] text-(--m-muted)">
            Transcript · 34 min · 4 speakers
          </p>
        </div>
        <span className="rounded-full bg-(--m-panel) px-2 py-0.5 text-[7.5px] text-(--m-muted)">
          Share
        </span>
      </div>
      <ul className="flex flex-col gap-2.5 px-4 pt-3">
        {TRANSCRIPT.map((line) => (
          <li
            key={line.time}
            className={
              line.marked
                ? "-mx-2 flex gap-2 rounded-md bg-(--m-accent)/10 px-2 py-1.5"
                : "flex gap-2"
            }
          >
            <Avatar who={line.who} size={16} />
            <div className="flex-1">
              <p className="text-[7.5px] text-(--m-muted)">
                <span className="font-semibold text-(--m-ink)">
                  {line.who.charAt(0).toUpperCase() + line.who.slice(1)}
                </span>{" "}
                {line.time}
              </p>
              <p className="text-[9px] leading-[1.4] text-(--m-ink)">
                {line.text}
              </p>
            </div>
          </li>
        ))}
      </ul>

      <motion.div
        variants={{
          closed: { opacity: 0, y: 8, scale: 0.96 },
          open: { opacity: 1, y: 0, scale: 1 },
        }}
        transition={
          instant
            ? { duration: 0 }
            : { type: "spring", duration: 0.5, bounce: 0.2, delay: 0.75 }
        }
        className="absolute top-[118px] left-16 w-[228px] rounded-xl bg-(--m-card) p-2.5 shadow-[0_0_0_1px_var(--m-line),0_12px_28px_-10px_oklch(0_0_0/0.3)]"
      >
        <div className="flex gap-2">
          <Avatar who="you" size={18} />
          <div>
            <p className="text-[8px] text-(--m-muted)">
              <span className="font-semibold text-(--m-ink)">You</span> 2m ago
            </p>
            <p className="mt-0.5 text-[9px] leading-[1.4] text-(--m-ink)">
              Confirm the 40% margin with finance before we send the quote.
            </p>
          </div>
        </div>
        <div className="mt-2 flex items-center gap-2 rounded-lg bg-(--m-panel) py-1 pr-1 pl-2.5">
          <span className="flex-1 text-[8.5px] text-(--m-ink)">
            Looping in Sam
            <span className="ml-px inline-block h-2.5 w-px translate-y-0.5 bg-(--m-accent)" />
          </span>
          <span className="flex size-5 items-center justify-center rounded-full bg-(--m-accent) text-white">
            <svg viewBox="0 0 12 12" className="size-2.5" fill="none">
              <path
                d="M6 9.5v-7M3 5l3-3 3 3"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </div>
      </motion.div>
    </div>
  );
}

function IPad({ instant }: { instant: boolean }) {
  return (
    <motion.div
      variants={{ closed: { x: 36 }, open: { x: 0 } }}
      transition={instant ? { duration: 0 } : { duration: 0.9, ease: EASE_OUT }}
      className="absolute top-12 left-8 w-[440px]"
    >
      <div className="absolute top-12 -left-[3px] flex flex-col gap-2.5">
        <div className={`h-8 w-[3px] rounded-l-sm ${SIDE_BUTTON}`} />
        <div className={`h-8 w-[3px] rounded-l-sm ${SIDE_BUTTON}`} />
      </div>
      <div className="absolute -top-[3px] left-14">
        <div className={`h-[3px] w-10 rounded-t-sm ${SIDE_BUTTON}`} />
      </div>
      <div className="rounded-[1.75rem] bg-neutral-100 p-2 shadow-sm ring-1 shadow-black/10 ring-black/10 dark:bg-neutral-800 dark:shadow-white/5 dark:ring-white/10">
        <div className="relative h-[320px] w-full overflow-hidden rounded-[1.25rem] bg-white dark:bg-neutral-900">
          <Screen delay={0.35} instant={instant}>
            <TabletScreen instant={instant} />
          </Screen>
        </div>
      </div>
    </motion.div>
  );
}

type Device = "mac" | "phone" | "tablet";

const CARDS: {
  device: Device;
  title: string;
  description: ReactNode;
  alt: string;
}[] = [
  {
    device: "mac",
    title: "Record on your Mac",
    description: (
      <>
        Press ⌘⇧R in any call. Transcription runs on the laptop, even offline,
        with{" "}
        <a href="#integrations" className={LINK}>
          every call app
        </a>
        .
      </>
    ),
    alt: "A MacBook in a Google Meet call, with the Parley recording bar at 12 minutes 48 seconds.",
  },
  {
    device: "phone",
    title: "Read it on your iPhone",
    description:
      "The summary syncs through your own iCloud and is ready before you reach the next room.",
    alt: "An iPhone showing the Pricing review summary with decisions and action items.",
  },
  {
    device: "tablet",
    title: "Review on your iPad",
    description:
      "Scrub the transcript, leave a note on any line, and bring your team into the thread.",
    alt: "An iPad showing a meeting transcript with a comment on a highlighted line.",
  },
];

function DeviceVisual({ device }: { device: Device }) {
  const instant = Boolean(useReducedMotion());

  return (
    <motion.div
      aria-hidden="true"
      initial="closed"
      whileInView="open"
      viewport={{ once: true, amount: 0.45 }}
      className="relative h-80 overflow-hidden rounded-[1.75rem] bg-(--m-panel) sm:h-[22rem]"
    >
      {device === "mac" ? <MacBook instant={instant} /> : null}
      {device === "phone" ? <IPhone instant={instant} /> : null}
      {device === "tablet" ? <IPad instant={instant} /> : null}
    </motion.div>
  );
}

export function Devices() {
  return (
    <Section id="devices" labelledBy="parley-devices-heading">
      <SectionHeader
        id="parley-devices-heading"
        title="At home on every screen."
        className="max-w-3xl"
      />
      <ul className="mx-auto mt-12 grid max-w-6xl gap-10 sm:mt-16 md:grid-cols-3 md:gap-5">
        {CARDS.map((card) => (
          <li key={card.device}>
            <figure>
              <DeviceVisual device={card.device} />
              <figcaption className="sr-only">{card.alt}</figcaption>
            </figure>
            <div className="mt-5 flex flex-col items-center gap-1.5 text-center">
              <h3 className="type-h3 text-(--m-ink)">
                {card.title}
              </h3>
              <p className="type-caption max-w-[34ch] text-(--m-muted)">
                {card.description}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

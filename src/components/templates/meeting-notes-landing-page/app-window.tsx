"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "motion/react";
import { useId, type ReactNode } from "react";
import { cn } from "@/src/lib/utils";
import {
  TrafficLights,
  EASE_OUT,
  logoSrc,
} from "@/src/components/templates/meeting-notes-landing-page/ui";

export type Surface = "record" | "transcript" | "summary" | "ask" | "search";

export const SPEAKERS = {
  dana: { name: "Dana Ruiz", avatar: 2, color: "#e2551f" },
  priya: { name: "Priya Nair", avatar: 6, color: "#3b74d9" },
  sam: { name: "Sam Okafor", avatar: 1, color: "#2f9467" },
  you: { name: "You", avatar: 3, color: "#7c5cd6" },
} as const;

type SpeakerKey = keyof typeof SPEAKERS;

const SIDEBAR_ACTIVE: Record<Surface, string> = {
  record: "Today",
  transcript: "All meetings",
  summary: "All meetings",
  ask: "All meetings",
  search: "Search",
};

export function Avatar({
  who,
  size = 22,
  className,
}: {
  who: SpeakerKey;
  size?: number;
  className?: string;
}) {
  const speaker = SPEAKERS[who];
  return (
    <img
      src={`https://assets.aceternity.com/avatars/${speaker.avatar}.webp`}
      alt=""
      width={size}
      height={size}
      draggable={false}
      className={cn(
        "shrink-0 rounded-full bg-(--m-chip) object-cover outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10",
        className,
      )}
      style={{ width: size, height: size }}
    />
  );
}

function Icon({ d, className }: { d: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("size-3.5", className)}
    >
      <path d={d} />
    </svg>
  );
}

const ICONS = {
  today: "M3 4.5h10v8.5H3zM3 7h10M6 2.5v3M10 2.5v3",
  meetings: "M2.5 4h11M2.5 8h11M2.5 12h7",
  check: "M3 8.5l3 3 7-7",
  star: "M8 2.5l1.7 3.5 3.8.5-2.8 2.7.7 3.8L8 11.2 4.6 13l.7-3.8L2.5 6.5l3.8-.5z",
  search: "M7 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM14 14l-3.5-3.5",
  folder: "M2.5 4.5h4l1.5 1.5h5.5v6.5h-11z",
  sidebar: "M2.5 3.5h11v9h-11zM6 3.5v9",
  sparkle: "M8 2v3M8 11v3M2 8h3M11 8h3M4 4l2 2M10 10l2 2M12 4l-2 2M6 10l-2 2",
  share: "M8 2.5v7M5 5l3-3 3 3M3 9v4h10V9",
} as const;

function Sidebar({ surface }: { surface: Surface }) {
  const active = SIDEBAR_ACTIVE[surface];
  const highlightId = useId();
  const shouldReduceMotion = useReducedMotion();
  const items = [
    { label: "Today", icon: ICONS.today, count: "3" },
    { label: "All meetings", icon: ICONS.meetings, count: "248" },
    { label: "Action items", icon: ICONS.check, count: "12" },
    { label: "Starred", icon: ICONS.star, count: "9" },
    { label: "Search", icon: ICONS.search, count: "" },
  ];
  const folders = [
    { label: "Sales calls", color: "#e2551f" },
    { label: "Design crit", color: "#3b74d9" },
    { label: "1:1s", color: "#2f9467" },
    { label: "Hiring", color: "#c98a1b" },
  ];

  return (
    <aside className="flex w-[212px] shrink-0 flex-col gap-5 border-r border-(--m-win-line) bg-(--m-win-side) px-3 pt-4 pb-3">
      <div className="flex items-center justify-between px-1.5">
        <TrafficLights />
        <Icon d={ICONS.sidebar} className="text-(--m-muted)" />
      </div>
      <nav className="flex flex-col gap-px text-[12.5px]">
        {items.map((item) => (
          <div
            key={item.label}
            className={cn(
              "relative flex items-center gap-2 rounded-md px-2 py-[5px] text-(--m-ink)/80",
              item.label === active && "text-(--m-ink)",
            )}
          >
            {item.label === active ? (
              <motion.span
                layoutId={highlightId}
                className="absolute inset-0 rounded-md bg-(--m-ink)/7"
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { type: "spring", duration: 0.45, bounce: 0.12 }
                }
              />
            ) : null}
            <Icon d={item.icon} className="relative text-(--m-muted)" />
            <span className="relative flex-1">{item.label}</span>
            <span className="relative text-[11px] text-(--m-muted) tabular-nums">
              {item.count}
            </span>
          </div>
        ))}
      </nav>
      <div className="flex flex-col gap-px text-[12.5px]">
        <p className="px-2 pb-1 text-[10.5px] font-medium tracking-wide text-(--m-muted) uppercase">
          Folders
        </p>
        {folders.map((folder) => (
          <div
            key={folder.label}
            className="flex items-center gap-2 rounded-md px-2 py-[5px] text-(--m-ink)/80"
          >
            <span
              className="size-2 rounded-[3px]"
              style={{ backgroundColor: folder.color }}
            />
            {folder.label}
          </div>
        ))}
      </div>
      <div className="mt-auto rounded-lg bg-(--m-win) p-2.5 shadow-[0_0_0_1px_var(--m-win-line)]">
        <p className="text-[10.5px] font-medium tracking-wide text-(--m-muted) uppercase">
          Up next · 2:30 PM
        </p>
        <p className="mt-1 text-[12px] font-medium text-(--m-ink)">
          Acme renewal
        </p>
        <div className="mt-2 flex items-center gap-1.5">
          <img
            src={logoSrc("googlemeet", "00897B")}
            alt=""
            className="size-3"
          />
          <span className="text-[11px] text-(--m-muted)">
            Auto-record is on
          </span>
        </div>
      </div>
    </aside>
  );
}

function Toolbar({ title, meta }: { title: string; meta: ReactNode }) {
  return (
    <div className="flex h-[52px] shrink-0 items-center gap-3 border-b border-(--m-win-line) px-5">
      <div className="flex flex-col">
        <p className="text-[13px] font-semibold text-(--m-ink)">{title}</p>
        <p className="text-[11px] text-(--m-muted)">{meta}</p>
      </div>
      <div className="ml-auto flex items-center gap-2 text-(--m-muted)">
        <div className="flex h-7 w-[180px] items-center gap-1.5 rounded-md bg-(--m-ink)/5 px-2 text-[11.5px]">
          <Icon d={ICONS.search} className="size-3" />
          Search meetings
          <span className="ml-auto text-[10.5px]">⌘K</span>
        </div>
        <span className="flex size-7 items-center justify-center rounded-md">
          <Icon d={ICONS.share} />
        </span>
      </div>
    </div>
  );
}

function Waveform({ bars = 72 }: { bars?: number }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="flex h-[120px] items-center justify-center gap-[3px]">
      {Array.from({ length: bars }, (_, index) => {
        const seed = Math.sin(index * 12.9898) * 43758.5453;
        const rand = seed - Math.floor(seed);
        const envelope = Math.sin((index / (bars - 1)) * Math.PI);
        const base = 0.18 + envelope * (0.35 + rand * 0.45);
        return (
          <motion.span
            key={index}
            className="w-[4px] origin-center rounded-full bg-(--m-ink)"
            style={{ height: 120, opacity: 0.25 + envelope * 0.75 }}
            initial={{ scaleY: base }}
            animate={
              shouldReduceMotion
                ? { scaleY: base }
                : { scaleY: [base, base * 0.35, base * 1.1, base * 0.6, base] }
            }
            transition={{
              duration: 1.1 + rand * 0.9,
              repeat: Infinity,
              ease: "easeInOut",
              delay: rand * 0.6,
            }}
          />
        );
      })}
    </div>
  );
}

function RecordScreen() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <>
      <Toolbar
        title="Pricing review"
        meta={
          <span className="inline-flex items-center gap-1.5">
            <img
              src={logoSrc("googlemeet", "00897B")}
              alt=""
              className="size-3"
            />
            Google Meet · Dana, Priya, Sam and you
          </span>
        }
      />
      <div className="flex flex-1 flex-col items-center px-10 pt-9">
        <div className="flex items-center gap-2 rounded-full bg-(--m-accent)/10 px-3 py-1 text-[12px] font-medium text-(--m-accent)">
          <motion.span
            className="size-2 rounded-full bg-(--m-accent)"
            animate={shouldReduceMotion ? undefined : { opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          />
          Recording
        </div>
        <p className="mt-3 text-[44px] font-light tracking-tight text-(--m-ink) tabular-nums">
          12:48
        </p>
        <div className="mt-4 w-full">
          <Waveform />
        </div>
        <div className="mt-6 flex w-full max-w-[560px] flex-col gap-3 text-[13px] leading-5">
          <div className="flex gap-2.5">
            <Avatar who="dana" />
            <p className="text-(--m-ink)/85">
              If Teams moves to fourteen a seat, we keep the annual discount and
              the math still works.
            </p>
          </div>
          <div className="flex gap-2.5 opacity-55">
            <Avatar who="priya" />
            <p className="text-(--m-ink)/85">
              Then churn changes. I&rsquo;ll rerun the numbers tonight
              and&hellip;
            </p>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-center gap-3 border-t border-(--m-win-line) py-3">
        <span className="rounded-md px-3 py-1.5 text-[12px] font-medium text-(--m-ink) shadow-[0_0_0_1px_var(--m-win-line)]">
          Mark moment <span className="text-(--m-muted)">⌘M</span>
        </span>
        <span className="flex h-8 items-center gap-2 rounded-md bg-(--m-accent) px-3 text-[12px] font-medium text-white">
          <span className="size-2.5 rounded-[2px] bg-white" />
          Stop
        </span>
      </div>
    </>
  );
}

const TRANSCRIPT: { who: SpeakerKey; at: string; text: string }[] = [
  {
    who: "sam",
    at: "13:21",
    text: "Every renewal this quarter asked about seat pricing first.",
  },
  {
    who: "dana",
    at: "13:40",
    text: "Right. Twenty a seat is where Acme stalled last year.",
  },
  {
    who: "priya",
    at: "14:02",
    text: "Fourteen with the annual discount keeps margin above sixty percent.",
  },
  {
    who: "dana",
    at: "14:19",
    text: "Then let's do fourteen. I'll send Acme the revised quote by Friday.",
  },
  {
    who: "you",
    at: "14:35",
    text: "I'll update the pricing page once the quote is out.",
  },
  {
    who: "sam",
    at: "14:51",
    text: "Can we keep the old plan for anyone who signed before March?",
  },
];

function TranscriptScreen() {
  return (
    <>
      <Toolbar
        title="Pricing review"
        meta="Tue, Sep 22 · 34 min · 4 speakers"
      />
      <div className="flex flex-1 flex-col gap-1 overflow-hidden px-6 pt-4">
        {TRANSCRIPT.map((line) => {
          const speaker = SPEAKERS[line.who];
          const isPlaying = line.at === "14:19";
          return (
            <div
              key={line.at}
              className={cn(
                "flex gap-3 rounded-lg px-3 py-2.5",
                isPlaying && "bg-(--m-accent)/8",
              )}
            >
              <Avatar who={line.who} size={26} />
              <div className="flex flex-col gap-0.5">
                <p className="flex items-baseline gap-2 text-[12px]">
                  <span className="font-semibold text-(--m-ink)">
                    {speaker.name}
                  </span>
                  <span
                    className={cn(
                      "text-(--m-muted) tabular-nums",
                      isPlaying && "text-(--m-accent)",
                    )}
                  >
                    {line.at}
                  </span>
                </p>
                <p className="text-[13px] leading-5 text-(--m-ink)/85">
                  {line.text}
                </p>
              </div>
            </div>
          );
        })}
      </div>
      <div className="flex items-center gap-3 border-t border-(--m-win-line) px-6 py-3">
        <span className="flex size-7 items-center justify-center rounded-full bg-(--m-ink) text-(--m-win)">
          <svg viewBox="0 0 10 10" className="size-2.5" aria-hidden="true">
            <rect
              x="1.5"
              y="1"
              width="2.5"
              height="8"
              rx="0.5"
              fill="currentColor"
            />
            <rect
              x="6"
              y="1"
              width="2.5"
              height="8"
              rx="0.5"
              fill="currentColor"
            />
          </svg>
        </span>
        <span className="text-[11px] text-(--m-muted) tabular-nums">14:19</span>
        <div className="relative h-1 flex-1 rounded-full bg-(--m-ink)/10">
          <div className="absolute inset-y-0 left-0 w-[42%] rounded-full bg-(--m-ink)" />
        </div>
        <span className="text-[11px] text-(--m-muted) tabular-nums">34:06</span>
      </div>
    </>
  );
}

const TALK_TIME: { who: SpeakerKey; share: number }[] = [
  { who: "dana", share: 38 },
  { who: "priya", share: 27 },
  { who: "sam", share: 21 },
  { who: "you", share: 14 },
];

function SummaryScreen() {
  const decisions = [
    "Teams plan moves to $14 per seat, billed yearly.",
    "Customers who signed before March keep their current price.",
    "Pricing page updates after the Acme quote goes out.",
  ];
  const actions: {
    text: string;
    who: SpeakerKey;
    due: string;
    done?: boolean;
  }[] = [
    { text: "Send Acme the revised quote", who: "dana", due: "Fri" },
    {
      text: "Rerun churn model at $14",
      who: "priya",
      due: "Tonight",
      done: true,
    },
    { text: "Update pricing page copy", who: "you", due: "Next week" },
  ];
  const moments = [
    { at: "04:12", label: "Renewal feedback" },
    { at: "14:02", label: "Margin at $14" },
    { at: "14:19", label: "Decision made" },
    { at: "22:40", label: "Grandfathering" },
  ];

  return (
    <>
      <Toolbar
        title="Pricing review"
        meta="Summary written 8 seconds after the call"
      />
      <div className="flex flex-1 gap-8 overflow-hidden px-8 pt-6">
        <div className="flex flex-1 flex-col gap-6">
          <p className="text-[14px] leading-6 text-(--m-ink)/85">
            The team agreed to cut the Teams price to hit renewals without
            losing margin. Dana owns the Acme quote; existing customers stay on
            their plan.
          </p>
          <div className="flex flex-col gap-2">
            <p className="text-[11px] font-semibold tracking-wide text-(--m-muted) uppercase">
              Decisions
            </p>
            {decisions.map((decision) => (
              <p
                key={decision}
                className="flex gap-2.5 text-[13px] leading-5 text-(--m-ink)"
              >
                <span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-(--m-ink)/40" />
                {decision}
              </p>
            ))}
          </div>
          <div className="flex flex-col gap-1">
            <p className="pb-1 text-[11px] font-semibold tracking-wide text-(--m-muted) uppercase">
              Action items
            </p>
            {actions.map((action) => (
              <div
                key={action.text}
                className="flex items-center gap-3 rounded-lg px-2 py-2 shadow-[0_1px_0_var(--m-win-line)]"
              >
                <span
                  className={cn(
                    "flex size-4 items-center justify-center rounded-[5px] shadow-[inset_0_0_0_1.5px_var(--m-line-strong)]",
                    action.done && "bg-(--m-ink) text-(--m-win) shadow-none",
                  )}
                >
                  {action.done ? (
                    <Icon d={ICONS.check} className="size-3" />
                  ) : null}
                </span>
                <span
                  className={cn(
                    "flex-1 text-[13px] text-(--m-ink)",
                    action.done && "text-(--m-muted) line-through",
                  )}
                >
                  {action.text}
                </span>
                <Avatar who={action.who} size={18} />
                <span className="w-[68px] text-right text-[11.5px] text-(--m-muted)">
                  {action.due}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-auto mb-6 flex items-center gap-3 rounded-xl bg-(--m-ink)/4 px-4 py-3">
            <img src={logoSrc("gmail", "EA4335")} alt="" className="size-4" />
            <p className="flex-1 text-[12.5px] text-(--m-ink)">
              Recap email to 4 attendees is drafted
            </p>
            <span className="rounded-full bg-(--m-ink) px-3 py-1 text-[11.5px] font-medium text-(--m-win)">
              Review
            </span>
          </div>
        </div>
        <div className="flex w-[210px] shrink-0 flex-col gap-2">
          <p className="text-[11px] font-semibold tracking-wide text-(--m-muted) uppercase">
            Key moments
          </p>
          {moments.map((moment) => (
            <div
              key={moment.at}
              className="flex items-center gap-2.5 rounded-lg bg-(--m-ink)/4 px-3 py-2.5"
            >
              <span className="text-[11px] font-medium text-(--m-accent) tabular-nums">
                {moment.at}
              </span>
              <span className="text-[12.5px] text-(--m-ink)">
                {moment.label}
              </span>
            </div>
          ))}
          <p className="pt-4 text-[11px] font-semibold tracking-wide text-(--m-muted) uppercase">
            Talk time
          </p>
          {TALK_TIME.map((row) => (
            <div key={row.who} className="flex items-center gap-2.5">
              <Avatar who={row.who} size={18} />
              <div className="h-1.5 flex-1 rounded-full bg-(--m-ink)/8">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${row.share}%`,
                    backgroundColor: SPEAKERS[row.who].color,
                  }}
                />
              </div>
              <span className="w-8 text-right text-[11px] text-(--m-muted) tabular-nums">
                {row.share}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

function AskScreen() {
  return (
    <>
      <Toolbar
        title="Ask Parley"
        meta="Answers from 248 meetings on this Mac"
      />
      <div className="flex flex-1 flex-col gap-5 overflow-hidden px-10 pt-7">
        <div className="ml-auto max-w-[420px] rounded-2xl rounded-br-md bg-(--m-ink) px-4 py-2.5 text-[13px] leading-5 text-(--m-win)">
          What price did we land on for Teams, and who&rsquo;s sending Acme the
          quote?
        </div>
        <div className="flex max-w-[560px] gap-3">
          <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-(--m-ink)/6 text-(--m-ink)">
            <Icon d={ICONS.sparkle} />
          </span>
          <div className="flex flex-col gap-3">
            <p className="text-[13.5px] leading-6 text-(--m-ink)">
              Teams moves to{" "}
              <strong className="font-semibold">$14 per seat</strong>, billed
              yearly. Dana agreed to send Acme the revised quote{" "}
              <strong className="font-semibold">by Friday</strong>. Customers
              who signed before March keep their current price.
            </p>
            <div className="flex flex-wrap gap-1.5">
              {[
                { at: "14:02", who: "priya" as const, label: "Pricing review" },
                { at: "14:19", who: "dana" as const, label: "Pricing review" },
                { at: "22:40", who: "sam" as const, label: "Pricing review" },
              ].map((cite) => (
                <span
                  key={cite.at}
                  className="inline-flex items-center gap-1.5 rounded-full bg-(--m-win) py-1 pr-2.5 pl-1 text-[11.5px] text-(--m-ink) shadow-[0_0_0_1px_var(--m-win-line)]"
                >
                  <Avatar who={cite.who} size={16} />
                  {cite.label}
                  <span className="text-(--m-accent) tabular-nums">
                    {cite.at}
                  </span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="px-10 pb-6">
        <div className="flex items-center gap-3 rounded-xl bg-(--m-win) px-4 py-3 shadow-[0_0_0_1px_var(--m-win-line),0_6px_20px_-8px_oklch(0_0_0/0.12)]">
          <span className="flex-1 text-[13px] text-(--m-muted)">
            Ask a follow-up about this meeting&hellip;
          </span>
          <span className="flex size-7 items-center justify-center rounded-full bg-(--m-ink) text-(--m-win)">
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
        </div>
      </div>
    </>
  );
}

function SearchScreen() {
  const results = [
    {
      title: "Q3 churn review",
      date: "Aug 14",
      at: "18:31",
      who: "priya" as const,
      before: "Net revenue ",
      match: "churn landed at 3.1 percent",
      after: ", down from 4.4 in the spring.",
    },
    {
      title: "Board prep",
      date: "Jul 29",
      at: "06:02",
      who: "priya" as const,
      before: "I'd lead with the ",
      match: "churn number",
      after: " before we get to the hiring plan.",
    },
    {
      title: "Pricing review",
      date: "Sep 22",
      at: "14:02",
      who: "priya" as const,
      before: "At fourteen, ",
      match: "churn would need to stay under four",
      after: " to keep margin above sixty.",
    },
  ];

  return (
    <>
      <Toolbar title="Search" meta="248 meetings · searched in 0.2 seconds" />
      <div className="flex flex-1 flex-col gap-4 overflow-hidden px-8 pt-6">
        <div className="flex items-center gap-2.5 rounded-xl bg-(--m-ink)/5 px-4 py-3">
          <Icon d={ICONS.search} className="size-4 text-(--m-muted)" />
          <span className="text-[14px] text-(--m-ink)">
            the churn number priya mentioned
          </span>
          <span className="ml-0.5 h-4 w-px bg-(--m-ink)" />
        </div>
        <div className="flex gap-1.5">
          {["Priya Nair", "Last 90 days", "Any folder"].map((filter, index) => (
            <span
              key={filter}
              className={cn(
                "rounded-full px-2.5 py-1 text-[11.5px] text-(--m-ink)/80 shadow-[0_0_0_1px_var(--m-win-line)]",
                index === 0 && "bg-(--m-ink) text-(--m-win) shadow-none",
              )}
            >
              {filter}
            </span>
          ))}
        </div>
        <div className="flex flex-col">
          {results.map((result) => (
            <div
              key={result.title}
              className="flex gap-3 border-b border-(--m-win-line) py-3.5"
            >
              <Avatar who={result.who} size={24} />
              <div className="flex flex-1 flex-col gap-1">
                <p className="flex items-baseline gap-2 text-[12px]">
                  <span className="font-semibold text-(--m-ink)">
                    {result.title}
                  </span>
                  <span className="text-(--m-muted)">{result.date}</span>
                  <span className="ml-auto text-(--m-accent) tabular-nums">
                    {result.at}
                  </span>
                </p>
                <p className="text-[13px] leading-5 text-(--m-ink)/80">
                  {result.before}
                  <mark className="rounded-[3px] bg-(--m-accent)/18 px-0.5 text-(--m-ink)">
                    {result.match}
                  </mark>
                  {result.after}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

const SCREENS: Record<Surface, () => ReactNode> = {
  record: RecordScreen,
  transcript: TranscriptScreen,
  summary: SummaryScreen,
  ask: AskScreen,
  search: SearchScreen,
};

const BLUR_SCREEN: Variants = {
  enter: { opacity: 0, scale: 0.985, filter: "blur(8px)" },
  center: {
    opacity: 1,
    scale: 1,
    filter: "blur(0px)",
    transition: { duration: 0.42, ease: EASE_OUT },
  },
  exit: {
    opacity: 0,
    scale: 1.01,
    filter: "blur(6px)",
    transition: { duration: 0.22, ease: EASE_OUT },
  },
};

const FADE_SCREEN: Variants = {
  enter: { opacity: 0 },
  center: { opacity: 1, transition: { duration: 0.2 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

export const WINDOW_WIDTH = 1040;
export const WINDOW_HEIGHT = 640;

export function AppWindow({ surface }: { surface: Surface }) {
  const shouldReduceMotion = useReducedMotion();
  const Screen = SCREENS[surface];

  return (
    <div
      className="flex overflow-hidden rounded-[14px] bg-(--m-win) shadow-[0_0_0_1px_var(--m-win-line),0_1px_2px_oklch(0_0_0/0.04),0_24px_60px_-24px_oklch(0_0_0/0.2)]"
      style={{ width: WINDOW_WIDTH, height: WINDOW_HEIGHT }}
    >
      <Sidebar surface={surface} />
      <div className="relative flex-1">
        <AnimatePresence initial={false}>
          <motion.div
            key={surface}
            className="absolute inset-0 flex origin-top flex-col bg-(--m-win)"
            variants={shouldReduceMotion ? FADE_SCREEN : BLUR_SCREEN}
            initial="enter"
            animate="center"
            exit="exit"
          >
            <Screen />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

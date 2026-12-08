"use client";

import {
  IconAdjustments,
  IconArrowRight,
  IconBolt,
  IconCheck,
  IconCpu,
  IconLock,
  IconPin,
  IconUpload,
  type Icon,
} from "@tabler/icons-react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "@/src/lib/utils";
import { DeepSeekLogo, GoogleLogo, MetaLogo, MistralLogo, OpenAILogo, QwenLogo } from "@/src/components/inference-landing-page/ai-logos";
import { Button, EASE, Eyebrow, MONO, Section } from "@/src/components/inference-landing-page/ui";

const ADVANCE_SECONDS = 5;

type Category = {
  label: string;
  mark: (props: { className?: string }) => ReactNode;
  model: string;
  description: string;
  kind: string;
  chips: string[];
  more: number;
  user: { name: string; avatar: string; question: string };
  steps: string[];
  intro: string;
  table: { title: string; columns: string[]; rows: string[][] };
};

const AVATAR = (n: number) => `https://assets.aceternity.com/avatars/realistic-${n}.webp`;

const CATEGORIES: Category[] = [
  {
    label: "Meta",
    mark: MetaLogo,
    model: "llama-3.1-70b-instruct",
    description: "General chat and tool use. Tuned for support teams and agents.",
    kind: "Chat",
    chips: ["128k context", "fp8"],
    more: 4,
    user: { name: "Jordan", avatar: AVATAR(1), question: "Which tickets need a person today?" },
    steps: ["Read 214 open tickets", "Checked order status in Shopify"],
    intro: "These tickets need a person, as of 09:40:",
    table: {
      title: "Escalation queue",
      columns: ["Ticket", "Customer", "Issue", "Waiting", "Priority"],
      rows: [
        ["#4821", "Meridian Health", "Refund over limit", "3 h", "High"],
        ["#4817", "Torchlight Systems", "Wrong item sent", "1 h", "Medium"],
        ["#4809", "Castleford Inc.", "Address change", "25 min", "Low"],
        ["#4802", "Northwind", "Invoice copy", "10 min", "Low"],
      ],
    },
  },
  {
    label: "Mistral",
    mark: MistralLogo,
    model: "mistral-large-2",
    description: "Strong reasoning and function calling in dozens of languages.",
    kind: "Chat",
    chips: ["128k context", "JSON mode"],
    more: 3,
    user: { name: "Alex", avatar: AVATAR(4), question: "Draft replies for the French inbox." },
    steps: ["Translated 18 emails", "Matched answers from the FAQ"],
    intro: "18 drafts are ready. These 3 need a review:",
    table: {
      title: "Drafts to review",
      columns: ["Customer", "Topic", "Language", "Confidence"],
      rows: [
        ["Claire Moreau", "Late delivery", "French", "72%"],
        ["Lucas Bernard", "Invoice copy", "French", "68%"],
        ["Emma Petit", "Return label", "French", "64%"],
        ["Hugo Laurent", "Damaged box", "French", "61%"],
      ],
    },
  },
  {
    label: "Qwen",
    mark: QwenLogo,
    model: "qwen-2.5-coder-32b",
    description: "Code completion, review and edits across a full repository.",
    kind: "Code",
    chips: ["32k context", "Fill in the middle"],
    more: 5,
    user: { name: "Sam", avatar: AVATAR(5), question: "Why is CI failing on main?" },
    steps: ["Read the last 5 CI runs", "Opened src/date.ts"],
    intro: "One timezone bug breaks these tests:",
    table: {
      title: "Failing tests",
      columns: ["Test", "File", "Since", "Fix"],
      rows: [
        ["parses ISO dates", "date.test.ts:42", "a3f9c1", "Pass zone: utc"],
        ["formats due dates", "invoice.test.ts:88", "a3f9c1", "Same fix"],
        ["renders calendar", "calendar.test.tsx:17", "a3f9c1", "Update snapshot"],
        ["sorts by created", "list.test.ts:9", "a3f9c1", "Same fix"],
      ],
    },
  },
  {
    label: "DeepSeek",
    mark: DeepSeekLogo,
    model: "deepseek-r1",
    description: "Thinks step by step before it answers hard questions.",
    kind: "Reasoning",
    chips: ["64k context", "fp8"],
    more: 3,
    user: { name: "Riley", avatar: AVATAR(1), question: "Why did p95 latency spike at 14:00?" },
    steps: ["Read 2M traces from 13:30 to 14:30", "Compared the regions"],
    intro: "Cold starts in one region explain most of it:",
    table: {
      title: "Latency by region",
      columns: ["Region", "p50", "p95", "Cold starts", "Change"],
      rows: [
        ["eu-central", "44 ms", "1.4 s", "12", "+310%"],
        ["us-east", "39 ms", "120 ms", "0", "+2%"],
        ["ap-northeast", "41 ms", "118 ms", "1", "−1%"],
        ["sa-east", "57 ms", "160 ms", "0", "+1%"],
      ],
    },
  },
  {
    label: "Google",
    mark: GoogleLogo,
    model: "gemma-2-27b-it",
    description: "A compact model with high quality for its size.",
    kind: "Chat",
    chips: ["8k context", "bf16"],
    more: 4,
    user: { name: "Taylor", avatar: AVATAR(4), question: "Write the changelog for this week." },
    steps: ["Read 9 merged pull requests", "Grouped them by area"],
    intro: "Three entries, ready to publish:",
    table: {
      title: "Changelog",
      columns: ["Area", "Title", "PRs", "Status"],
      rows: [
        ["Runtime", "Faster cold starts", "4", "Ready"],
        ["API", "Pinned model versions", "3", "Ready"],
        ["Dashboard", "New usage charts", "2", "Draft"],
        ["Docs", "Batch API guide", "1", "Draft"],
      ],
    },
  },
  {
    label: "OpenAI",
    mark: OpenAILogo,
    model: "gpt-oss-120b",
    description: "Open-weight reasoning model with tool use and adjustable effort.",
    kind: "Open weights",
    chips: ["128k context", "MXFP4"],
    more: 2,
    user: { name: "Casey", avatar: AVATAR(5), question: "Summarize yesterday’s support calls." },
    steps: ["Transcribed 46 calls with whisper-large-v3", "Tagged each call by topic"],
    intro: "Most calls were about delivery dates:",
    table: {
      title: "Call topics",
      columns: ["Topic", "Calls", "Avg length", "Sentiment"],
      rows: [
        ["Delivery date", "19", "4 min", "Neutral"],
        ["Refunds", "11", "6 min", "Negative"],
        ["Setup help", "9", "7 min", "Positive"],
        ["Billing", "7", "5 min", "Neutral"],
      ],
    },
  },
];

const FEATURES: { icon: Icon; label: string }[] = [
  { icon: IconBolt, label: "Cold starts under 2 sec" },
  { icon: IconLock, label: "Private weights" },
  { icon: IconCpu, label: "H100, H200 and L40S" },
  { icon: IconAdjustments, label: "fp8 and int4 builds" },
  { icon: IconPin, label: "Pinned model versions" },
  { icon: IconUpload, label: "Your own fine-tunes" },
];

export function Catalog() {
  const reduceMotion = !!useReducedMotion();
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { amount: 0.35 });
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [manual, setManual] = useState(false);
  const category = CATEGORIES[active];
  const autoplay = !reduceMotion && !paused && !manual && inView;

  const select = (index: number) => {
    setActive(index);
    setManual(true);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const keys: Record<string, number> = {
      ArrowDown: (active + 1) % CATEGORIES.length,
      ArrowRight: (active + 1) % CATEGORIES.length,
      ArrowUp: (active - 1 + CATEGORIES.length) % CATEGORIES.length,
      ArrowLeft: (active - 1 + CATEGORIES.length) % CATEGORIES.length,
      Home: 0,
      End: CATEGORIES.length - 1,
    };
    const next = keys[event.key];
    if (next === undefined) return;
    event.preventDefault();
    select(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <Section id="models" labelledBy={`${id}-heading`} className="py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <div className="lg:pt-6">
          <Eyebrow>Model catalog</Eyebrow>
          <h2
            id={`${id}-heading`}
            className="mt-6 max-w-[18ch] text-4xl tracking-tight text-balance sm:text-5xl lg:text-4xl xl:text-5xl"
          >
            Every open model, <br className="max-sm:hidden" />
            ready to serve
          </h2>
          <p className="mt-5 max-w-[44ch] text-base text-pretty text-(--paper)/60">
            Pick from more than a hundred tuned builds, or bring your own weights. Each one runs on
            the same API.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="#catalog" variant="secondary" scheme="dark" size="lg" rounded>
              Browse all models
              <IconArrowRight data-icon="inline-end" aria-hidden />
            </Button>
            <Button href="#custom" variant="outline" scheme="dark" size="lg" rounded>
              Upload weights
            </Button>
          </div>
          <ul role="list" className="mt-12 grid grid-cols-1 gap-x-6 gap-y-4 border-t border-white/[0.06] pt-8 sm:grid-cols-2">
            {FEATURES.map((feature) => (
              <li key={feature.label} className="flex items-center gap-3 text-sm text-(--paper)/75">
                <feature.icon className="size-4 shrink-0 text-(--paper)/45" stroke={1.75} aria-hidden />
                {feature.label}
              </li>
            ))}
          </ul>
        </div>

        <div
          className="rounded-[20px] bg-[#141414] p-1.5 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="flex flex-col gap-1.5 sm:flex-row lg:h-[580px]">
            <div
              role="tablist"
              aria-label="Model providers"
              aria-orientation="vertical"
              onKeyDown={onKeyDown}
              className="flex shrink-0 gap-1 overflow-x-auto p-1 [scrollbar-width:none] sm:w-14 sm:flex-col sm:overflow-visible"
            >
              {CATEGORIES.map((item, i) => {
                const selected = i === active;
                return (
                  <button
                    key={item.label}
                    ref={(el) => {
                      tabRefs.current[i] = el;
                    }}
                    id={`${id}-tab-${i}`}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls={`${id}-panel`}
                    aria-label={item.label}
                    title={item.label}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => select(i)}
                    className={cn(
                      "group relative grid size-12 shrink-0 place-items-center rounded-xl transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--paper)",
                      selected ? "text-(--paper)" : "text-(--paper)/45 hover:text-(--paper)/80",
                    )}
                  >
                    {selected && (
                      <motion.span
                        layoutId={`${id}-rail`}
                        className="absolute inset-0 rounded-xl bg-white/[0.07] ring-1 ring-white/10"
                        transition={reduceMotion ? { duration: 0 } : { type: "spring", bounce: 0.15, duration: 0.45 }}
                      />
                    )}
                    <item.mark
                      className={cn(
                        "relative size-6 transition-opacity duration-200",
                        selected ? "opacity-100" : "opacity-70 group-hover:opacity-100",
                      )}
                    />
                    {selected && (
                      <motion.span
                        key={`${active}-${autoplay}`}
                        aria-hidden
                        className="absolute inset-x-3 bottom-1 h-px origin-left rounded-full bg-(--brand)"
                        initial={{ scaleX: autoplay ? 0 : 1, opacity: autoplay ? 1 : 0 }}
                        animate={{ scaleX: 1 }}
                        transition={autoplay ? { duration: ADVANCE_SECONDS, ease: "linear" } : { duration: 0 }}
                        onAnimationComplete={() => {
                          if (autoplay) setActive((current) => (current + 1) % CATEGORIES.length);
                        }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div
              id={`${id}-panel`}
              role="tabpanel"
              aria-labelledby={`${id}-tab-${active}`}
              className="relative grid min-h-[520px] min-w-0 flex-1 overflow-hidden rounded-[14px] bg-[#0a0a0a] shadow-[0_1px_2px_rgba(0,0,0,0.6),0_4px_12px_-2px_rgba(0,0,0,0.55),0_16px_32px_-12px_rgba(0,0,0,0.7)]"
            >
              <AnimatePresence initial={false}>
                <motion.div
                  key={active}
                  className="col-start-1 row-start-1 flex min-h-0 min-w-0 flex-col"
                  initial={{ opacity: 0, y: reduceMotion ? 0 : 10, filter: reduceMotion ? "blur(0px)" : "blur(8px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: reduceMotion ? 0 : -10, filter: reduceMotion ? "blur(0px)" : "blur(8px)" }}
                  transition={{ duration: reduceMotion ? 0.15 : 0.45, ease: EASE }}
                >
                  <CategoryPane category={category} reduceMotion={reduceMotion} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

function CategoryPane({ category, reduceMotion }: { category: Category; reduceMotion: boolean }) {
  const stagger = (i: number) => ({
    initial: { opacity: 0, y: reduceMotion ? 0 : 8 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.4, ease: EASE, delay: reduceMotion ? 0 : 0.1 + i * 0.07 },
  });
  const Mark = category.mark;

  return (
    <>
      <motion.div {...stagger(0)} className="border-b border-white/[0.06] p-5">
        <div className="flex items-center gap-2.5">
          <Mark className="size-6 shrink-0" />
          <h3 className="truncate text-lg font-medium tracking-tight" style={MONO}>
            {category.model}
          </h3>
        </div>
        <p className="mt-2 max-w-[52ch] text-sm text-pretty text-(--paper)/55">{category.description}</p>
        <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.05] py-1 pr-2.5 pl-1.5 text-xs text-(--paper)/80 ring-1 ring-white/10">
            <Mark className="size-3.5" />
            {category.kind}
          </span>
          {category.chips.map((chip) => (
            <span
              key={chip}
              className="rounded-full bg-white/[0.05] px-2.5 py-1 text-xs text-(--paper)/65 ring-1 ring-white/[0.06]"
            >
              {chip}
            </span>
          ))}
          <span className="pl-1 text-xs text-(--paper)/40">+{category.more} builds</span>
        </div>
      </motion.div>

      <div className="relative min-h-0 flex-1 overflow-hidden p-5 [mask-image:linear-gradient(to_bottom,black_75%,transparent)]">
        <motion.div {...stagger(1)}>
          <p className="flex items-center gap-2 text-sm text-(--paper)/80">
            <img
              src={category.user.avatar}
              alt=""
              width={20}
              height={20}
              className="size-5 rounded-full object-cover"
            />
            {category.user.name}
          </p>
          <p className="mt-2 w-fit max-w-[85%] rounded-xl bg-white/[0.06] px-3.5 py-2.5 text-sm text-(--paper)/85">
            {category.user.question}
          </p>
        </motion.div>

        <motion.div {...stagger(2)} className="mt-5">
          <p className="flex items-center gap-2 text-sm font-medium text-(--paper)/90">
            <Mark className="size-4" />
            {category.model}
          </p>
          <ul role="list" className="mt-2 space-y-1">
            {category.steps.map((step) => (
              <li key={step} className="flex items-center gap-2 text-xs text-(--paper)/50">
                <IconCheck className="size-3 text-(--brand)" stroke={2.5} aria-hidden />
                {step}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-(--paper)/85">{category.intro}</p>
        </motion.div>

        <motion.div {...stagger(3)} className="mt-4 border-t border-white/[0.06] pt-4">
          <p className="text-sm font-medium text-(--paper)/90">{category.table.title}</p>
          <div className="mt-3 overflow-x-auto rounded-lg ring-1 ring-white/10 [scrollbar-width:none]">
            <table className="w-full text-left text-xs whitespace-nowrap">
              <thead className="bg-white/[0.04] text-(--paper)/60">
                <tr>
                  {category.table.columns.map((column) => (
                    <th key={column} scope="col" className="border-r border-white/[0.06] px-3 py-2.5 font-medium last:border-r-0">
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="text-(--paper)/80">
                {category.table.rows.map((row) => (
                  <tr key={row[0]} className="border-t border-white/[0.06]">
                    {row.map((cell, i) => (
                      <td
                        key={i}
                        className="border-r border-white/[0.06] px-3 py-2.5 tabular-nums last:border-r-0"
                        style={i === 0 ? MONO : undefined}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </>
  );
}

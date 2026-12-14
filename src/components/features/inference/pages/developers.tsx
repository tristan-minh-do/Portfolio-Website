"use client";
import { IconArrowRight, IconCheck, IconCopy, IconPlayerPlayFilled } from "@tabler/icons-react";
import { AnimatePresence, motion, useReducedMotion, useInView } from "motion/react";
import { useRef, useState, useId, type KeyboardEvent, type ReactNode, useEffect } from "react";
import { cn } from "@/src/lib/utils";
import { Button, EASE, Section, MONO, useLiveSeries } from "@/src/components/features/inference/ui";

import { Liveline } from "liveline";

type Result = {
  title: string;
  aside: ReactNode;
  metrics: [string, string][];
  body: (props: { reduceMotion: boolean }) => ReactNode;
};

type Tab = {
  label: string;
  description: string;
  badge?: string;
  file: string;
  code: string;
  highlight: number[];
  result: Result;
};

const ADVANCE_SECONDS = 6;
const LINE_HEIGHT = 24;
const CODE_PAD = 16;

const TABS: Tab[] = [
  {
    label: "Chat completions",
    description: "OpenAI-compatible, with streaming on by default.",
    file: "main.py",
    highlight: [4, 9],
    code: `import os
from openai import OpenAI

client = OpenAI(
    base_url="https://api.kestrel.dev/v1",
    api_key=os.environ["KESTREL_API_KEY"],
)

stream = client.chat.completions.create(
    model="llama-3.1-70b-instruct",
    messages=[{"role": "user", "content": "Where is my order?"}],
    stream=True,
)

for chunk in stream:
    print(chunk.choices[0].delta.content, end="")`,
    result: {
      title: "Response",
      aside: <StatusDot on>Streaming</StatusDot>,
      metrics: [
        ["First token", "84 ms"],
        ["Throughput", "2,410 tok/s"],
        ["Cost", "$0.0004"],
      ],
      body: (props) => <StreamBody {...props} />,
    },
  },
  {
    label: "Function calling",
    description: "Typed tools and strict JSON output.",
    file: "refund.ts",
    highlight: [6],
    code: `const response = await client.chat.completions.create({
  model: "qwen-2.5-32b-instruct",
  messages: [{ role: "user", content: "Refund order 4821" }],
  tools: [{
    type: "function",
    function: {
      name: "refund_order",
      parameters: {
        type: "object",
        properties: { order_id: { type: "string" } },
      },
    },
  }],
});`,
    result: {
      title: "Tool call",
      aside: <StatusDot on>Valid</StatusDot>,
      metrics: [
        ["Latency", "112 ms"],
        ["Tool", "refund_order"],
        ["Retries", "0"],
      ],
      body: (props) => <ToolBody {...props} />,
    },
  },
  {
    label: "Batch",
    description: "Half price for jobs that can wait a day.",
    badge: "50% off",
    file: "batch.py",
    highlight: [3],
    code: `batch = client.batches.create(
    input_file_id="file_8f2c",
    endpoint="/v1/chat/completions",
    completion_window="24h",
)

print(batch.id, batch.status)`,
    result: {
      title: "Batch jobs",
      aside: <span className="text-xs text-(--paper)/50">Last 24 hours</span>,
      metrics: [
        ["Requests", "427,700"],
        ["Price", "50% off"],
        ["Saved", "$1,912"],
      ],
      body: (props) => <BatchBody {...props} />,
    },
  },
  {
    label: "Fine-tuning",
    description: "Train LoRA adapters on your own data.",
    file: "train.py",
    highlight: [3],
    code: `job = client.fine_tuning.jobs.create(
    model="llama-3.1-8b-instruct",
    training_file="file_support_tickets",
    method={"type": "lora", "rank": 16},
    hyperparameters={"n_epochs": 3},
)

print(job.id, job.status)`,
    result: {
      title: "Training loss",
      aside: <StatusDot on>Epoch 3 of 3</StatusDot>,
      metrics: [
        ["Step", "1,240 / 1,500"],
        ["Loss", "0.412"],
        ["Time left", "6 min"],
      ],
      body: (props) => <TrainingBody {...props} />,
    },
  },
  {
    label: "Tracing",
    description: "See latency and cost for each request.",
    badge: "New",
    file: "terminal",
    highlight: [2],
    code: `curl https://api.kestrel.dev/v1/chat/completions \\
  -H "Authorization: Bearer $KESTREL_API_KEY" \\
  -H "X-Kestrel-Trace: true" \\
  -d '{"model": "llama-3.1-70b-instruct", "messages": [...]}'`,
    result: {
      title: "Live traces",
      aside: <StatusDot on>ap-northeast</StatusDot>,
      metrics: [
        ["p50 total", "418 ms"],
        ["In flight", "3"],
        ["Cost / req", "$0.0011"],
      ],
      body: (props) => <TraceBody {...props} />,
    },
  },
];

const TOKEN =
  /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`[^`]*`)|(#.*$|\/\/.*$)|\b(import|from|const|await|new|def|return|for|in|curl)\b|\b(true|false|True|False|None|null|\d+(?:\.\d+)?)\b|(\B-[A-Za-z]\b)|\b([A-Za-z_]\w*)(?=\()|\b([A-Za-z_]\w*)(?==[^=]|:\s)/gm;

const TOKEN_COLORS = [
  "text-[#a5d6a7]",
  "text-(--paper)/35",
  "text-[#6fc1ff]",
  "text-[#c3a6ff]",
  "text-[#6fc1ff]",
  "text-[#f2c879]",
  "text-[#f5a97f]",
];

function highlight(line: string) {
  const parts: ReactNode[] = [];
  let last = 0;
  for (const match of line.matchAll(TOKEN)) {
    const index = match.index ?? 0;
    if (index > last) parts.push(line.slice(last, index));
    const text = match[0];
    const group = match.slice(1).findIndex((value) => value !== undefined);
    parts.push(
      <span key={index} className={TOKEN_COLORS[group] ?? ""}>
        {text}
      </span>,
    );
    last = index + text.length;
  }
  if (last < line.length) parts.push(line.slice(last));
  return parts;
}

function blur(reduceMotion: boolean, amount: number) {
  return reduceMotion ? "blur(0px)" : `blur(${amount}px)`;
}

export function Developers() {
  const reduceMotion = !!useReducedMotion();
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { amount: 0.3 });
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [runs, setRuns] = useState(0);
  const [paused, setPaused] = useState(false);
  const [manual, setManual] = useState(false);
  const tab = TABS[active];
  const autoplay = !reduceMotion && !paused && !manual && inView;

  const select = (index: number) => {
    setActive(index);
    setManual(true);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const keys: Record<string, number> = {
      ArrowRight: (active + 1) % TABS.length,
      ArrowLeft: (active - 1 + TABS.length) % TABS.length,
      Home: 0,
      End: TABS.length - 1,
    };
    const next = keys[event.key];
    if (next === undefined) return;
    event.preventDefault();
    select(next);
    tabRefs.current[next]?.focus();
  };

  const reveal = (delay: number) => ({
    initial: { opacity: 0, filter: blur(reduceMotion, 8), y: reduceMotion ? 0 : 8 },
    whileInView: { opacity: 1, filter: "blur(0px)", y: 0 },
    viewport: { once: true, amount: 0.6 },
    transition: { duration: 0.6, ease: EASE, delay },
  });

  return (
    <Section id="developers" labelledBy={`${id}-heading`} className="">
      <div className="mx-auto max-w-7xl px-6">
        <motion.p {...reveal(0)} className="type-subcaption">
          Developers
        </motion.p>
        <motion.h2
          {...reveal(0.04)}
          id={`${id}-heading`}
          className="type-h2 mt-1 max-w-[22ch]"
        >
          Change one URL. <br className="max-sm:hidden" />
          Keep the code you have.
        </motion.h2>
        <motion.p {...reveal(0.08)} className="type-p mt-5 max-w-[56ch] text-(--paper)/60">
          Kestrel speaks the OpenAI API, so the SDKs and tools you use today work without changes.
        </motion.p>
        <motion.div {...reveal(0.16)} className="mt-8 flex flex-wrap gap-3">
          <Button href="#docs" variant="secondary" scheme="dark" size="lg" rounded>
            Read the docs
            <IconArrowRight data-icon="inline-end" aria-hidden />
          </Button>
          <Button href="#keys" variant="outline" scheme="dark" size="lg" rounded>
            Get an API key
          </Button>
        </motion.div>

        <div
          role="tablist"
          aria-label="Developer features"
          onKeyDown={onKeyDown}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="-mx-6 mt-16 flex snap-x scroll-px-6 overflow-x-auto px-6 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-5 md:overflow-visible md:px-0"
        >
          {TABS.map((item, i) => {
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
                tabIndex={selected ? 0 : -1}
                onClick={() => select(i)}
                className="group relative w-56 shrink-0 snap-start py-5 pr-6 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--paper) md:w-auto"
              >
                <span className="absolute inset-x-0 top-0 h-px bg-white/10" />
                {selected && (
                  <motion.span
                    key={`${active}-${autoplay}`}
                    className="absolute inset-x-0 top-0 h-px origin-left bg-(--brand)"
                    initial={{ scaleX: autoplay ? 0 : 1 }}
                    animate={{ scaleX: 1 }}
                    transition={autoplay ? { duration: ADVANCE_SECONDS, ease: "linear" } : { duration: 0 }}
                    onAnimationComplete={() => {
                      if (autoplay) setActive((current) => (current + 1) % TABS.length);
                    }}
                  />
                )}
                <span className="flex items-center gap-2">
                  <span
                    className={cn(
                      "text-sm font-medium transition-colors duration-150",
                      selected ? "text-(--paper)" : "text-(--paper)/55 group-hover:text-(--paper)/80",
                    )}
                  >
                    {item.label}
                  </span>
                  {item.badge && (
                    <span className="rounded-full bg-(--brand)/15 px-1.5 py-0.5 text-[11px] font-medium text-(--brand)">
                      {item.badge}
                    </span>
                  )}
                </span>
                <span
                  className={cn(
                    "mt-1.5 block text-sm text-pretty transition-colors duration-150",
                    selected ? "text-(--paper)/65" : "text-(--paper)/40",
                  )}
                >
                  {item.description}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        id={`${id}-panel`}
        role="tabpanel"
        aria-labelledby={`${id}-tab-${active}`}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="mt-4 border-y border-white/[0.06] bg-white/[0.015] py-10 sm:py-14"
      >
        <div className="mx-auto grid max-w-7xl gap-6 px-6 lg:h-[460px] lg:grid-cols-[1.15fr_1fr]">
          <CodeCard
            tab={tab}
            motionKey={active}
            reduceMotion={reduceMotion}
            onRun={() => {
              setRuns((r) => r + 1);
              setManual(true);
            }}
          />
          <ResultPanel result={tab.result} motionKey={active} runKey={runs} reduceMotion={reduceMotion} />
        </div>
      </div>
    </Section>
  );
}

function Swap({
  motionKey,
  reduceMotion,
  delay = 0,
  className,
  children,
}: {
  motionKey: number;
  reduceMotion: boolean;
  delay?: number;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span className={cn("grid", className)}>
      <AnimatePresence initial={false}>
        <motion.span
          key={motionKey}
          className="col-start-1 row-start-1"
          initial={{ opacity: 0, filter: blur(reduceMotion, 6), y: reduceMotion ? 0 : 6 }}
          animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          exit={{ opacity: 0, filter: blur(reduceMotion, 6), y: reduceMotion ? 0 : -6 }}
          transition={{ duration: reduceMotion ? 0.15 : 0.4, ease: EASE, delay }}
        >
          {children}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

const LANGUAGES: Record<string, { name: string; tag: string }> = {
  py: { name: "Python 3.12", tag: "py" },
  ts: { name: "TypeScript", tag: "ts" },
  sh: { name: "Shell", tag: "sh" },
};

const languageFor = (file: string) =>
  file.endsWith(".py") ? LANGUAGES.py : file.endsWith(".ts") ? LANGUAGES.ts : LANGUAGES.sh;

const INNER_SHADOW =
  "shadow-[0_1px_2px_rgba(0,0,0,0.6),0_4px_12px_-2px_rgba(0,0,0,0.55),0_16px_32px_-12px_rgba(0,0,0,0.7)]";

function CodeCard({
  tab,
  motionKey,
  reduceMotion,
  onRun,
}: {
  tab: Tab;
  motionKey: number;
  reduceMotion: boolean;
  onRun: () => void;
}) {
  const [copied, setCopied] = useState(false);
  const lines = tab.code.split("\n");
  const language = languageFor(tab.file);
  const caretLine = tab.highlight[0];
  const caretCol = (lines[caretLine]?.length ?? 0) + 1;

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1600);
    return () => clearTimeout(timer);
  }, [copied]);

  return (
    <div className="flex min-h-[340px] min-w-0 flex-col rounded-2xl bg-[#141414] p-1.5 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]">
      <div className="flex h-10 shrink-0 items-center justify-between gap-2 pr-1 pl-0.5">
        <div className="flex min-w-0 items-center gap-1">
          <span className={cn("flex h-7 items-center gap-2 rounded-lg bg-background-dark pr-3 pl-1.5", INNER_SHADOW)}>
            <span
              className="grid h-4 min-w-5 place-items-center rounded bg-white/[0.08] px-1 text-[9px] font-semibold text-(--paper)/70 uppercase"
              style={MONO}
            >
              <Swap motionKey={motionKey} reduceMotion={reduceMotion}>
                {language.tag}
              </Swap>
            </span>
            <Swap motionKey={motionKey} reduceMotion={reduceMotion} className="text-xs text-(--paper)/85">
              <span style={MONO}>{tab.file}</span>
            </Swap>
          </span>
          <span className="hidden h-7 items-center px-3 text-xs text-(--paper)/30 sm:flex" style={MONO} aria-hidden>
            .env
          </span>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label={copied ? "Copied" : "Copy code"}
            onClick={() => {
              navigator.clipboard?.writeText(tab.code);
              setCopied(true);
            }}
            className="relative grid size-7 place-items-center rounded-md text-(--paper)/45 hover:bg-white/5 hover:text-(--paper) focus-visible:outline-2 focus-visible:outline-(--paper)"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={copied ? "check" : "copy"}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.6 }}
                transition={{ duration: 0.15 }}
              >
                {copied ? (
                  <IconCheck className="size-4 text-(--brand)" aria-hidden />
                ) : (
                  <IconCopy className="size-4" stroke={1.75} aria-hidden />
                )}
              </motion.span>
            </AnimatePresence>
          </button>
          <Button variant="secondary" scheme="dark" size="sm" onClick={onRun} aria-label="Run this code and replay the response">
            <IconPlayerPlayFilled data-icon="inline-start" className="size-3" />
            Run
          </Button>
        </div>
      </div>

      <pre className={cn("relative mt-1 min-h-0 flex-1 overflow-auto rounded-xl bg-background-dark text-[13px]/6", INNER_SHADOW)} style={MONO}>
        <AnimatePresence initial={false}>
          {tab.highlight.map((line, i) => (
            <motion.span
              key={i}
              aria-hidden
              className="absolute inset-x-0 h-6 bg-white/[0.035]"
              initial={{ opacity: 0, y: CODE_PAD + line * LINE_HEIGHT }}
              animate={{ opacity: 1, y: CODE_PAD + line * LINE_HEIGHT }}
              exit={{ opacity: 0 }}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { y: { type: "spring", stiffness: 260, damping: 30 }, opacity: { duration: 0.25 } }
              }
            >
              <span className="absolute inset-y-1 left-0 w-0.5 rounded-full bg-(--brand)" />
            </motion.span>
          ))}
        </AnimatePresence>

        <div className="grid py-4">
          <AnimatePresence initial={false}>
            <motion.code
              key={motionKey}
              className="relative col-start-1 row-start-1 block"
              exit={{ opacity: 0, filter: blur(reduceMotion, 4), transition: { duration: 0.2 } }}
            >
              {lines.map((line, i) => {
                const marked = tab.highlight.includes(i);
                return (
                  <motion.span
                    key={i}
                    className="flex pr-4"
                    initial={{ opacity: 0, x: reduceMotion ? 0 : -8, filter: blur(reduceMotion, 4) }}
                    animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                    transition={{
                      duration: reduceMotion ? 0.15 : 0.35,
                      ease: EASE,
                      delay: reduceMotion ? 0 : 0.12 + i * 0.025,
                    }}
                  >
                    <span
                      className={cn(
                        "w-11 shrink-0 pr-4 text-right select-none",
                        marked ? "text-(--paper)/55" : "text-(--paper)/15",
                      )}
                    >
                      {i + 1}
                    </span>
                    <span className="whitespace-pre text-(--paper)/80">
                      {highlight(line)}
                      {i === caretLine && (
                        <motion.span
                          aria-hidden
                          className="ml-px inline-block h-4 w-0.5 translate-y-[3px] bg-(--paper)"
                          animate={reduceMotion ? undefined : { opacity: [1, 1, 0, 0] }}
                          transition={{ duration: 1.1, times: [0, 0.5, 0.5, 1], repeat: Infinity, ease: "linear" }}
                        />
                      )}
                    </span>
                  </motion.span>
                );
              })}
            </motion.code>
          </AnimatePresence>
        </div>
      </pre>

      <div className="flex h-8 shrink-0 items-center justify-between gap-3 px-2.5 pt-1 text-[11px] text-(--paper)/40" style={MONO}>
        <span className="flex items-center gap-3">
          <Swap motionKey={motionKey} reduceMotion={reduceMotion}>
            {language.name}
          </Swap>
          <span className="max-sm:hidden">UTF-8</span>
        </span>
        <span className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 max-sm:hidden">
            <span className="size-1.5 rounded-full bg-emerald-400" />
            api.kestrel.dev
          </span>
          <span className="tabular-nums">
            Ln {caretLine + 1}, Col {caretCol}
          </span>
        </span>
      </div>
    </div>
  );
}

function ResultPanel({
  result,
  motionKey,
  runKey,
  reduceMotion,
}: {
  result: Result;
  motionKey: number;
  runKey: number;
  reduceMotion: boolean;
}) {
  return (
    <div className="flex min-h-[360px] flex-col rounded-2xl bg-[#141414] p-1.5 text-(--paper) shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]">
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl bg-background-dark shadow-[0_1px_2px_rgba(0,0,0,0.6),0_4px_12px_-2px_rgba(0,0,0,0.55),0_16px_32px_-12px_rgba(0,0,0,0.7)]">
        <div className="flex h-11 shrink-0 items-center justify-between border-b border-white/[0.06] px-4">
          <Swap motionKey={motionKey} reduceMotion={reduceMotion} className="text-sm font-medium">
            {result.title}
          </Swap>
          <Swap motionKey={motionKey} reduceMotion={reduceMotion} delay={0.05} className="justify-items-end">
            {result.aside}
          </Swap>
        </div>
        <div className="grid min-h-0 flex-1">
          <AnimatePresence initial={false}>
            <motion.div
              key={`${motionKey}-${runKey}`}
              className="col-start-1 row-start-1 min-h-0"
              initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.985, filter: blur(reduceMotion, 10) }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: reduceMotion ? 1 : 1.01, filter: blur(reduceMotion, 10) }}
              transition={{ duration: reduceMotion ? 0.15 : 0.45, ease: EASE }}
              style={{ transformOrigin: "50% 0%" }}
            >
              {result.body({ reduceMotion })}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <dl className="grid grid-cols-3 gap-4 px-4 pt-4 pb-3">
        {result.metrics.map(([label, value], i) => (
          <div key={i} className="min-w-0">
            <dt className="text-xs text-(--paper)/50">
              <Swap motionKey={motionKey} reduceMotion={reduceMotion} delay={0.08 + i * 0.05}>
                {label}
              </Swap>
            </dt>
            <dd className="mt-1 text-lg font-semibold tracking-tight tabular-nums">
              <Swap motionKey={motionKey} reduceMotion={reduceMotion} delay={0.12 + i * 0.05}>
                <span className="block truncate">{value}</span>
              </Swap>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function StatusDot({ on, children }: { on: boolean; children: ReactNode }) {
  return (
    <span className="flex items-center gap-1.5 text-xs text-(--paper)/50">
      <span className={cn("size-1.5 rounded-full", on ? "bg-(--brand)" : "bg-white/25")} />
      {children}
    </span>
  );
}

const REPLY =
  "Your order #4821 left our Berlin warehouse this morning. It should reach you on Thursday, and you can track it from the link in your confirmation email.";

function StreamBody({ reduceMotion }: { reduceMotion: boolean }) {
  const words = REPLY.split(" ");
  const [count, setCount] = useState(reduceMotion ? words.length : 0);

  useEffect(() => {
    if (reduceMotion) return;
    const timer = setInterval(() => {
      setCount((c) => {
        if (c >= words.length) {
          clearInterval(timer);
          return c;
        }
        return c + 1;
      });
    }, 70);
    return () => clearInterval(timer);
  }, [reduceMotion, words.length]);

  const done = count >= words.length;

  return (
    <div className="p-4">
      <p className="w-fit rounded-xl bg-white/[0.06] px-3.5 py-2 text-sm text-(--paper)/70">
        Where is my order?
      </p>
      <p className="mt-4 text-[15px]/7 text-(--paper)/90">
        {words.slice(0, count).map((word, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, filter: "blur(3px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 0.3 }}
          >
            {word}{" "}
          </motion.span>
        ))}
        {!done && <span className="ml-0.5 inline-block h-4 w-1.5 translate-y-0.5 bg-(--brand)" />}
      </p>
    </div>
  );
}

function ToolBody({ reduceMotion }: { reduceMotion: boolean }) {
  const checks = ["Matched the refund_order tool", "Arguments fit the JSON schema", "Ready for your handler"];
  return (
    <div className="p-4">
      <pre className="rounded-lg bg-black/30 p-4 text-[13px]/6 text-(--paper)/80 ring-1 ring-white/[0.08]" style={MONO}>
        {`{
  "name": "refund_order",
  "arguments": {
    "order_id": "4821"
  }
}`}
      </pre>
      <ul className="mt-4 space-y-2.5 text-sm">
        {checks.map((item, i) => (
          <motion.li
            key={item}
            className="flex items-center gap-2.5 text-(--paper)/80"
            initial={{ opacity: 0, x: reduceMotion ? 0 : -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35, ease: EASE, delay: reduceMotion ? 0 : 0.35 + i * 0.12 }}
          >
            <motion.span
              className="grid size-4 place-items-center rounded-full bg-(--brand) text-white"
              initial={{ scale: reduceMotion ? 1 : 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 500, damping: 24, delay: reduceMotion ? 0 : 0.4 + i * 0.12 }}
            >
              <IconCheck className="size-2.5" stroke={3} aria-hidden />
            </motion.span>
            {item}
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

const JOBS = [
  { id: "batch_21a", requests: "120,000", progress: 100 },
  { id: "batch_21b", requests: "48,500", progress: 72 },
  { id: "batch_21c", requests: "9,200", progress: 18 },
  { id: "batch_21d", requests: "250,000", progress: 0 },
];

function BatchBody({ reduceMotion }: { reduceMotion: boolean }) {
  return (
    <div className="px-4">
      <div className="grid grid-cols-[1fr_auto_1.2fr_auto] items-center gap-x-4 border-b border-white/[0.06] py-2.5 text-xs text-(--paper)/45">
        <span>Job</span>
        <span>Requests</span>
        <span>Progress</span>
        <span className="w-14 text-right">Status</span>
      </div>
      {JOBS.map((job, i) => (
        <motion.div
          key={job.id}
          className="grid grid-cols-[1fr_auto_1.2fr_auto] items-center gap-x-4 border-b border-white/[0.05] py-3.5 text-sm last:border-0"
          initial={{ opacity: 0, y: reduceMotion ? 0 : 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: EASE, delay: reduceMotion ? 0 : 0.15 + i * 0.07 }}
        >
          <span className="text-xs text-(--paper)/80" style={MONO}>
            {job.id}
          </span>
          <span className="text-(--paper)/65 tabular-nums">{job.requests}</span>
          <span className="h-1.5 overflow-hidden rounded-full bg-white/[0.08]">
            <motion.span
              className="block h-full origin-left rounded-full bg-(--brand)"
              style={{ width: `${job.progress}%` }}
              initial={{ scaleX: reduceMotion ? 1 : 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, ease: EASE, delay: reduceMotion ? 0 : 0.3 + i * 0.08 }}
            />
          </span>
          <span className="w-14 text-right text-xs text-(--paper)/50">
            {job.progress === 100 ? "Done" : job.progress === 0 ? "Queued" : `${job.progress}%`}
          </span>
        </motion.div>
      ))}
    </div>
  );
}

const LOSS_POINTS = 48;

const seedLoss = () =>
  Array.from({ length: LOSS_POINTS }, (_, i) => {
    const t = i / (LOSS_POINTS - 1);
    return 0.42 + 1.9 * Math.exp(-t * 4.2) + Math.sin(i * 1.7) * 0.025;
  });

const stepLoss = (previous: number) =>
  Math.max(0.38, previous + (0.405 - previous) * 0.06 + (Math.random() - 0.5) * 0.03);

function TrainingBody({ reduceMotion }: { reduceMotion: boolean }) {
  const data = useLiveSeries({
    seed: seedLoss,
    step: stepLoss,
    intervalMs: 700,
    active: !reduceMotion,
  });
  const value = data[data.length - 1]?.value ?? 0;

  return (
    <div className="h-full min-h-48 p-2">
      <Liveline
        data={data}
        value={value}
        loading={data.length === 0}
        theme="dark"
        color="#0099ff"
        window={32}
        momentum={false}
        badgeVariant="minimal"
        formatValue={(v) => v.toFixed(3)}
        lerpSpeed={reduceMotion ? 1 : 0.08}
      />
    </div>
  );
}

type TraceStatus = "running" | "warning" | "error" | "done";

const STAGES = ["Route", "Queue", "Prefill", "Decode", "Stream"];

const STATUS_STYLE: Record<TraceStatus, { color: string; pillText: string; label: string }> = {
  running: { color: "#0099ff", pillText: "text-white", label: "Running" },
  warning: { color: "#e2a63f", pillText: "text-[#161616]", label: "Slow queue" },
  error: { color: "#d1685f", pillText: "text-white", label: "Failing over" },
  done: { color: "#5cb87f", pillText: "text-[#161616]", label: "Done" },
};

type Trace = {
  id: string;
  model: string;
  percent: number;
  status: TraceStatus;
};

const TRACES: Trace[] = [
  { id: "req_7f4a1f", model: "llama-3.1-70b", percent: 100, status: "done" },
  { id: "req_7f49c1", model: "qwen-2.5-32b", percent: 28, status: "warning" },
  { id: "req_7f49e6", model: "whisper-large-v3", percent: 44, status: "running" },
];

const traceStage = (trace: Trace) => Math.min(STAGES.length - 1, Math.floor(trace.percent / (100 / STAGES.length)));

function TraceBody({ reduceMotion }: { reduceMotion: boolean }) {
  const [filter, setFilter] = useState("");

  const query = filter.trim().toLowerCase();
  const visible = TRACES.filter(
    (trace) => !query || trace.model.includes(query) || trace.id.includes(query),
  );

  return (
    <div className="h-full p-2">
      <div className="flex h-full flex-col text-[#e8e8e8]">
        <ul className="space-y-1 rounded-lg bg-white/[0.03] p-1.5 ring-1 ring-white/[0.05]">
          {visible.map((trace) => (
            <TraceRow key={trace.id} trace={trace} />
          ))}
          {visible.length === 0 && (
            <li className="px-2 py-2.5 text-xs text-[#8a8a8a]">No traces match “{filter}”.</li>
          )}
        </ul>

        <label className="mt-2 flex h-10 items-center gap-2 rounded-md px-3 ring-1 ring-white/10 focus-within:ring-white/30">
          <span className="sr-only">Filter traces by model or request ID</span>
          <input
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
            placeholder="Filter by model or request ID"
            className="min-w-0 flex-1 bg-transparent text-sm text-[#e8e8e8] placeholder:text-[#8a8a8a] focus:outline-none"
          />
          <span className="size-2.5 rounded-full ring-2 ring-[#8a8a8a]" aria-hidden />
        </label>

        <div className="mt-auto flex items-center justify-between gap-3 px-1 pt-2 text-xs text-[#8a8a8a]">
          <span>Sampling 1 in 100</span>
          <span className="flex items-center gap-3">
            <span className="max-sm:hidden">ap-northeast</span>
            <span className="text-[#e8e8e8]">Live</span>
            <motion.span
              aria-hidden
              className="size-3 rounded-full border-2 border-[#0099ff]/25 border-t-[#0099ff]"
              animate={reduceMotion ? undefined : { rotate: 360 }}
              transition={{ duration: 1, ease: "linear", repeat: Infinity }}
            />
          </span>
        </div>
      </div>
    </div>
  );
}

function TraceRow({ trace }: { trace: Trace }) {
  const pillRef = useRef<HTMLSpanElement>(null);
  const [pillWidth, setPillWidth] = useState(0);

  useEffect(() => {
    const el = pillRef.current;
    if (!el) return;
    const observer = new ResizeObserver(() => setPillWidth(el.offsetWidth));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const style = STATUS_STYLE[trace.status];
  const stage = traceStage(trace);
  const [stageName, stageCount] =
    trace.status === "done"
      ? ["Done", `${STAGES.length}/${STAGES.length}`]
      : [STAGES[stage], `${stage + 1}/${STAGES.length}`];

  return (
    <li
      className="grid grid-cols-[auto_minmax(0,7.5rem)_1fr_2.75rem] items-center gap-3 rounded px-2 py-1.5"
      aria-label={`${trace.id}, ${trace.model}, ${stageName} ${stageCount}, ${style.label}, ${trace.percent} percent`}
    >
      <span className="size-1.5 rounded-full" style={{ backgroundColor: style.color }} />
      <span className="min-w-0">
        <span className="block truncate text-xs text-[#e8e8e8]" style={MONO}>
          {trace.id}
        </span>
        <span className="block truncate text-[11px] text-[#8a8a8a]">{trace.model}</span>
      </span>

      <span className="relative h-6 overflow-hidden rounded-full bg-[#2b2b2b]" aria-hidden>
        {Array.from({ length: 9 }, (_, i) => (
          <span
            key={i}
            className={cn(
              "absolute top-1/2 w-px -translate-y-1/2 bg-white/15",
              i % 2 === 1 ? "h-3.5 bg-white/25" : "h-2",
            )}
            style={{ left: `${(i + 1) * 10}%` }}
          />
        ))}
        <span
          className="absolute inset-y-0 left-0 flex min-w-fit justify-end"
          style={{ width: `${trace.percent}%`, color: style.color }}
        >
          <span
            className="absolute inset-y-0 left-0 [mask-image:linear-gradient(to_right,transparent,black_85%)]"
            style={{
              right: pillWidth / 2,
              backgroundImage: "radial-gradient(currentColor 1px, transparent 1.3px)",
              backgroundSize: "4px 4px",
            }}
          />
          <span
            ref={pillRef}
            className={cn(
              "relative z-10 flex h-full shrink-0 items-center gap-1 rounded-full px-2.5 text-[11px] font-semibold whitespace-nowrap",
              style.pillText,
            )}
            style={{ backgroundColor: style.color }}
          >
            {stageName}
            <span className="font-normal opacity-75 tabular-nums">{stageCount}</span>
          </span>
        </span>
      </span>

      <span className="text-right text-xs text-[#8a8a8a] tabular-nums">{trace.percent}%</span>
    </li>
  );
}

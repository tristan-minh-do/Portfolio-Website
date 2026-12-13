"use client";

import { IconCheck, IconFileText } from "@tabler/icons-react";
import {
  animate,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
  type Ref,
} from "react";
import { cn } from "@/src/lib/utils";
import { Bar, Roll, Spinner, usePlayOnce, useSafeReducedMotion } from "@/src/components/templates/ai-visibility/faux";
import { EngineTile, type Engine } from "@/src/components/templates/ai-visibility/logos";
import { CitedMark, EASE_OUT } from "@/src/components/templates/ai-visibility/ui";
import { ChartBarInteractive } from "@/src/components/charts/bar-chart-interactive";
import { ChartBar } from "lucide-react";
import { ChartBarStacked } from "@/src/components/charts/bar-chart-mixed";
import { ChartRadarLegend } from "@/src/components/charts/radar-chart-multiple-legend";
import { ChartRadarDots } from "@/src/components/charts/radar-chart";
import { ChartPieInteractive } from "@/src/components/charts/pie-graph";

/**
 * Features bento: 2 x 2 equal tiles (stageshow bento rules). The tile list,
 * written before the build:
 *
 *   Tile             Kind        Composition          The one thing             Moves
 *   Wrong answers    Component   text dissolving      a lens on the bad claim   lens follows the pointer (hover lead)
 *   Every engine     Component   card, bottom bleed   5 engines, one header     rows tick, header rolls to "All checked"
 *   Fixes            Component   page, bottom bleed   a suggested FAQ block     block opens, Apply fix turns Applied
 *   Shortlist        Stat        centered, dark       31% share of voice        number rolls up, segments grow
 *
 * Neighbors differ across and down: free text next to a card, a page next to
 * a stat. No window chrome in the grid (the hero owns it). Each picture plays
 * once as it scrolls in; only the lens reacts to hover. Pictures are
 * decorative (aria-hidden); the card copy says the same thing in words.
 */

const SHADOW = "shadow-[0_1px_2px_rgb(0_0_0/0.05),0_16px_40px_-20px_rgb(0_0_0/0.22)]";
const CARD =
  "group isolate flex flex-col overflow-hidden rounded-2xl bg-white shadow-[0_1px_1px_rgba(0,0,0,0.05),0_4px_6px_rgba(34,42,53,0.04),0_24px_68px_rgba(47,48,55,0.05),0_2px_3px_rgba(0,0,0,0.04)] dark:bg-neutral-900";
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/* 1. Lens: the wrong claim, magnified -------------------------------------- */

const LENS = 164;
const ZOOM = 1.4;
const RIM = 7;

const BEFORE = "Ledgerly is an invoicing tool for freelancers and small studios. It sends recurring invoices, takes card and bank payments, and follows up with late clients for you. Unlike Paytrail, it bills in more than one currency and adds tax for each country. ";
const CLAIM = "However, it has no mobile app";
const AFTER = ", so invoices can only be sent from a desktop browser. Plans start at $9 a month, with a free tier for up to three clients and a discount for yearly billing.";

function Paragraph({ magnified, claimRef }: { magnified?: boolean; claimRef?: Ref<HTMLSpanElement> }) {
  return (
    <p
      className={cn(
        "absolute inset-x-[-56px] top-1/2 -translate-y-1/2 px-6 text-[17px] leading-[31px] tracking-[-0.01em]",
        magnified ? "text-(--body)" : "text-[#c2c2c2]",
      )}
    >
      {BEFORE}
      <span
        ref={claimRef}
        className={cn(
          "relative rounded-[4px] decoration-[#f4525f] decoration-wavy decoration-[1.5px] underline-offset-[4px]",
          magnified ? "bg-[#f4525f]/14 text-[#b4232f] underline" : "text-[#e2a7ac]",
        )}
      >
        {CLAIM}
      </span>
      {AFTER}
    </p>
  );
}

function LensPicture() {
  return (
    <div className="absolute inset-x-6 top-8 bottom-0 sm:inset-x-10 sm:top-10">
      <ChartPieInteractive />
    </div>
  );
}

function Lens({
  cx,
  cy,
  lift,
  area,
}: {
  cx: MotionValue<number>;
  cy: MotionValue<number>;
  lift: MotionValue<number>;
  area: { w: number; h: number };
}) {
  const x = useTransform(cx, (v) => v - LENS / 2);
  const y = useTransform(cy, (v) => v - LENS / 2);
  const innerX = useTransform(cx, (v) => LENS / 2 - v * ZOOM);
  const innerY = useTransform(cy, (v) => LENS / 2 - v * ZOOM);
  const scale = useTransform(lift, [0, 1], [1, 1.04]);
  const shadow = useTransform(
    lift,
    [0, 1],
    [
      "0 18px 36px -14px rgba(0,0,0,0.32), 0 4px 10px rgba(0,0,0,0.06)",
      "0 30px 50px -16px rgba(0,0,0,0.36), 0 6px 14px rgba(0,0,0,0.08)",
    ],
  );
  const reach = LENS / 2 + RIM - 3;
  const joint = LENS / 2 + reach * Math.SQRT1_2;

  return (
    <motion.div style={{ x, y, scale }} className="pointer-events-none absolute top-0 left-0" >
      <div style={{ width: LENS, height: LENS }} className="relative">
        {/* Handle: a metal collar, then the grip, on the 45 degree radius */}
        <div
          className="absolute flex flex-col items-center"
          style={{ left: joint - 11, top: joint - 6, width: 22, rotate: "-45deg", transformOrigin: "50% 0" }}
        >
          <span className="h-4 w-[18px] rounded-[5px] bg-[linear-gradient(90deg,#a9a9a9,#f4f4f4_45%,#c4c4c4)] shadow-[0_1px_0_rgb(0_0_0/0.15)]" />
          <span className="-mt-0.5 h-[70px] w-[22px] rounded-b-full rounded-t-[8px] bg-[linear-gradient(90deg,#0d0d0d,#3b3b3b_42%,#161616)] shadow-[0_8px_16px_-6px_rgb(0_0_0/0.4)]" />
        </div>
        {/* Rim */}
        <motion.div
          style={{ inset: -RIM, boxShadow: shadow }}
          className="absolute rounded-full bg-[linear-gradient(145deg,#ffffff,#e4e4e4_55%,#cfcfcf)] ring-1 ring-black/10"
        />
        {/* Glass: the scene again, magnified, under a highlight */}
        <div className="absolute inset-0 overflow-hidden rounded-full bg-(--card) shadow-[inset_0_0_0_1px_rgb(0_0_0/0.08)]">
          <motion.div
            style={{ x: innerX, y: innerY, scale: ZOOM, originX: 0, originY: 0, width: area.w, height: area.h }}
            className="absolute top-0 left-0"
          >
            <Paragraph magnified />
          </motion.div>
          <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_22%,rgb(255_255_255/0.7),transparent_38%)]" />
          <span className="absolute inset-0 rounded-full shadow-[inset_0_4px_12px_rgb(0_0_0/0.14),inset_0_-3px_8px_rgb(255_255_255/0.8)]" />
        </div>
      </div>
    </motion.div>
  );
}

/* 2. Every engine: one daily check, row by row ----------------------------- */

const ENGINE_ROWS: { name: string; engine: Engine; result: string; found: boolean }[] = [
  { name: "ChatGPT", engine: "chatgpt", result: "Named #1", found: true },
  { name: "Claude", engine: "claude", result: "Cited", found: true },
  { name: "Gemini", engine: "gemini", result: "Named #2", found: true },
  { name: "Google", engine: "google", result: "Rank 2", found: true },
  { name: "Perplexity", engine: "perplexity", result: "Not named", found: false },
];

function EngineIcon({ engine }: { engine: Engine }) {
  return <EngineTile engine={engine} className="size-7 rounded-lg" />;
}

function ChecklistPicture() {
  return (
    <div className="absolute inset-x-6 top-8 bottom-0 sm:inset-x-10 sm:top-10">
      <ChartRadarDots />
    </div>
  );
}

/* 3. Fixes: a suggested block, written into the page ----------------------- */

function FixPicture() {
  const { ref, play, reduce } = usePlayOnce<HTMLDivElement>(0.6);
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!play) return;
    if (reduce) {
      setStep(3);
      return;
    }
    const timers = [
      window.setTimeout(() => setStep(1), 600),
      window.setTimeout(() => setStep(2), 2000),
      window.setTimeout(() => setStep(3), 2180),
    ];
    return () => timers.forEach(clearTimeout);
  }, [play, reduce]);

  const open = step >= 1;
  const applied = step >= 3;

  return (
    <div ref={ref} className="absolute inset-x-6 top-8 sm:top-10 -bottom-6 sm:inset-x-10">
      <ChartBarStacked />
    </div>
  );
}

/** Words that write themselves in, driven by the parent's stagger. */
function Words({ text, reduce }: { text: string; reduce: boolean }) {
  return text.split(" ").map((word, i) => (
    <motion.span
      key={i}
      variants={{ hidden: { opacity: 0 }, shown: { opacity: 1 } }}
      transition={reduce ? { duration: 0 } : { duration: 0.3, ease: EASE_OUT }}
    >
      {i > 0 && " "}
      {word}
    </motion.span>
  ));
}

/* 4. Shortlist: share of voice, the one dark tile -------------------------- */

const SHARES = [
  { name: "You", share: 31, color: "bg-(--card)", dot: "bg-(--card)" },
  { name: "Billwise", share: 24, color: "bg-[#6b6b6b]", dot: "bg-[#6b6b6b]" },
  { name: "Paytrail", share: 18, color: "bg-[#454545]", dot: "bg-[#454545]" },
  { name: "Others", share: 27, color: "bg-[#2a2a2a]", dot: "bg-[#2a2a2a] ring-1 ring-white/15" },
];

function SharePicture() {
  const { ref, play, reduce } = usePlayOnce<HTMLDivElement>(0.6);
  const value = useMotionValue(22);
  const label = useTransform(value, (v) => `${Math.round(v)}%`);

  useEffect(() => {
    if (!play) return;
    if (reduce) {
      value.jump(31);
      return;
    }
    const controls = animate(value, 31, { duration: 1.4, ease: [0.25, 0.8, 0.25, 1], delay: 0.5 });
    return () => controls.stop();
  }, [play, reduce, value]);

  return (
    <div ref={ref} className="absolute inset-0 grid place-items-center px-6 sm:px-10">
      <div className="w-full max-w-[340px]">
        <div className="text-[13px] text-[#a3a3a3]">Share of voice, invoicing prompts</div>
        <div className="mt-2 flex items-baseline gap-3 whitespace-nowrap">
          <motion.span className="text-[4rem] leading-none font-semibold tracking-[-0.05em] text-white tabular-nums">
            {label}
          </motion.span>
          <motion.span
            initial={false}
            animate={{ opacity: play ? 1 : 0 }}
            transition={reduce ? { duration: 0 } : { duration: 0.4, delay: 1.7 }}
            className="text-[13px] font-medium text-[#6fdc8c]"
          >
            +9 pts in 30 days
          </motion.span>
        </div>
        <div className="mt-7 flex h-2.5 gap-[3px]">
          {SHARES.map((s, i) => (
            <motion.span
              key={s.name}
              initial={false}
              animate={{ flexGrow: play ? s.share : 0.001 }}
              transition={reduce ? { duration: 0 } : { duration: 1, ease: EASE_OUT, delay: 0.5 + i * 0.09 }}
              className={cn("block min-w-0 basis-0 rounded-full", s.color)}
            />
          ))}
        </div>
        <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2.5">
          {SHARES.map((s) => (
            <li key={s.name} className="flex items-center gap-2 text-[13px]">
              <span className={cn("size-2 rounded-full", s.dot)} />
              <span className={s.name === "You" ? "font-semibold text-white" : "text-[#a3a3a3]"}>{s.name}</span>
              <span className={cn("ml-auto tabular-nums", s.name === "You" ? "text-white" : "text-[#8a8a8a]")}>
                {s.share}%
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* Section ------------------------------------------------------------------ */

const FEATURES: { title: string; body: string; Picture: () => ReactNode; dark?: boolean }[] = [
  {
    title: "Catch wrong answers",
    body: "Cited reads every answer about you and flags claims that are wrong or out of date, with the page that caused them.",
    Picture: LensPicture,
  },
  {
    title: "Every engine, every morning",
    body: "ChatGPT, Claude, Gemini, Perplexity and Google, checked each day with the questions your buyers really ask.",
    Picture: ChecklistPicture,
  },
  {
    title: "Fixes, not reports",
    body: "Every answer you lose comes with the page to change and a draft of the fix. Apply it, and the next check shows the result.",
    Picture: FixPicture,
  },
  {
    title: "Win the shortlist",
    body: "See how often AI names you next to your competitors, and which sources put them in the answer.",
    Picture: SharePicture,
    dark: true,
  },
];

export function Features() {
  const reduce = useSafeReducedMotion();

  return (
    <section id="features" aria-labelledby="features-title" className="relative z-10 scroll-mt-20 px-4 pt-20 sm:px-6 md:pt-20">
      <div className="mx-auto flex max-w-[1080px] flex-col items-center text-center">
        <p className="rounded-full bg-(--panel) px-3 py-1 text-[11px] font-semibold tracking-[0.14em] text-(--muted) uppercase">
          Features
        </p>
        <h2
          id="features-title"
          className="mt-5 text-2xl font-normal text-balance text-neutral-700 md:text-4xl lg:text-5xl dark:text-neutral-300"
        >
          See what AI tells your buyers
        </h2>
        <p className="mt-5 max-w-[46ch] text-base text-pretty text-(--muted) sm:text-[1.0625rem] sm:leading-7">
          Cited asks the questions your customers ask, in every major engine, every day. Then it shows you what to fix
          so the answer names you.
        </p>

        <ul className="mt-16 grid w-full gap-4 sm:mt-20 md:grid-cols-2 md:gap-5">
          {FEATURES.map(({ title, body, Picture, dark }, index) => (
            <motion.li
              key={title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={reduce ? { duration: 0 } : { duration: 0.6, ease: EASE_OUT, delay: (index % 2) * 0.1 }}
              className={cn(
                "px-6 pt-6 pb-9 sm:px-8 sm:pt-8 sm:pb-10",
                dark
                  ? "flex flex-col overflow-hidden rounded-2xl bg-[#111111] shadow-[0_1px_1px_rgba(0,0,0,0.05),0_4px_6px_rgba(34,42,53,0.04),0_24px_68px_rgba(47,48,55,0.05),0_2px_3px_rgba(0,0,0,0.04)] dark:bg-[#161616] dark:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08)]"
                  : CARD,
              )}
            >
              {/* Picture can bleed; title/copy sit above it in stacking order */}
              <div
                aria-hidden
                className="relative z-0 -mx-6 -mt-6 h-[360px] text-left select-none sm:-mx-8 sm:-mt-8"
              >
                <Picture />
              </div>
              <h3
                className={cn(
                  "relative z-10 mt-8 text-lg font-medium tracking-[-0.02em]",
                  dark ? "text-white" : "text-neutral-700 dark:text-neutral-300",
                )}
              >
                {title}
              </h3>
              <span
                aria-hidden
                className={cn(
                  "relative z-10 mx-auto my-4 h-px w-16",
                  dark ? "bg-white/15" : "bg-(--line)",
                )}
              />
              <p
                className={cn(
                  "relative z-10 mx-auto max-w-[40ch] text-[15px] leading-6 text-pretty",
                  dark ? "text-[#a3a3a3]" : "text-(--muted)",
                )}
              >
                {body}
              </p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

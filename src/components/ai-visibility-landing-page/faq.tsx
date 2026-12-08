"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useState, type ReactNode } from "react";
import { cn } from "@/src/lib/utils";
import { useSafeReducedMotion } from "@/src/components/ai-visibility-landing-page/faux";
import { EngineTile } from "@/src/components/ai-visibility-landing-page/logos";
import { EASE_OUT, FOCUS } from "@/src/components/ai-visibility-landing-page/ui";

/**
 * FAQ: a split header (heading, intro and a help link on the left, a small
 * spot picture made of the page's own parts on the right), then questions
 * grouped under centered category headings. Each group is one list of rows
 * on hairlines; a row's round toggle is a filled ink plus when closed and an
 * outlined minus when open (the plus's vertical stroke folds away). Panels
 * open on height with the answer fading in after; one question is open at a
 * time (opening one closes the other).
 */

const LINK = "font-medium text-(--ink) underline decoration-[#c4c4c4] underline-offset-[3px] hover:decoration-(--ink)";

const GROUPS: { title: string; items: { q: string; a: ReactNode }[] }[] = [
  {
    title: "Getting started",
    items: [
      {
        q: "Is this just SEO with a new name?",
        a: (
          <>
            <p>
              No. SEO tools track where your pages rank. Cited tracks what AI assistants say when your buyers ask for a
              tool like yours: if they name you, cite your pages, or leave you out, and which sources they read first.
            </p>
            <p>Good SEO still helps, because assistants read the same pages. Cited shows which of them matter.</p>
          </>
        ),
      },
      {
        q: "Which prompts should we track?",
        a: (
          <p>
            Cited suggests a starting set from your site, your competitors and the questions people ask in your
            category. Keep the ones that sound like your buyers, add your own, and{" "}
            <a href="#how-title" className={LINK}>
              see how checks run
            </a>
            .
          </p>
        ),
      },
      {
        q: "How long does setup take?",
        a: <p>About two minutes. Add your domain, keep or edit the suggested prompts, and the first check runs at once.</p>,
      },
    ],
  },
];

function Toggle({ open }: { open: boolean }) {
  const reduce = useSafeReducedMotion();
  const t = reduce ? { duration: 0 } : { duration: 0.25, ease: EASE_OUT };
  return (
    <span
      aria-hidden
      className={cn(
        "grid size-8 shrink-0 place-items-center rounded-full transition-[background-color,color] duration-250",
        open ? "bg-transparent text-(--ink) shadow-[inset_0_0_0_1.5px_var(--ink)]" : "bg-(--ink) text-(--on-ink)",
      )}
    >
      <svg viewBox="0 0 16 16" className="size-3.5" fill="none">
        <path d="M2.5 8h11" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" />
        <motion.path
          d="M8 2.5v11"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinecap="round"
          initial={false}
          animate={{ scaleY: open ? 0 : 1, opacity: open ? 0 : 1 }}
          transition={t}
          style={{ originX: "50%", originY: "50%" }}
        />
      </svg>
    </span>
  );
}

function Row({
  q,
  a,
  open,
  first,
  nextOpen,
  onToggle,
}: {
  q: string;
  a: ReactNode;
  open: boolean;
  first: boolean;
  /** The row below is open: this row's bottom line is that panel's top edge, so it hides too. */
  nextOpen: boolean;
  onToggle: () => void;
}) {
  const reduce = useSafeReducedMotion();
  const id = useId();
  return (
    // Open, the row becomes one rounded gray panel; the line above it (the
    // previous row's bottom line) and its own bottom line both hide.
    <li
      className={cn(
        "relative rounded-[24px] px-5 transition-colors duration-250 motion-reduce:transition-none sm:px-6",
        open ? "z-10 bg-(--panel)" : "bg-transparent",
      )}
    >
      {/* Hairlines are separate lines, not borders, so they never follow the
          panel's rounded corners; they hide while the row is open */}
      {first && (
        <span aria-hidden className={cn("absolute inset-x-0 top-0 h-px bg-(--line)", open && "opacity-0")} />
      )}
      <span
        aria-hidden
        className={cn("absolute inset-x-0 bottom-0 h-px bg-(--line)", (open || nextOpen) && "opacity-0")}
      />
      <h4>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={onToggle}
          className={cn(
            "flex w-full items-center justify-between gap-6 py-5 text-left text-base font-medium text-(--ink) sm:py-6 sm:text-[17px]",
            FOCUS,
            "focus-visible:ring-offset-4",
          )}
        >
          {q}
          <Toggle open={open} />
        </button>
      </h4>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            role="region"
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            transition={reduce ? { duration: 0 } : { duration: 0.35, ease: EASE_OUT }}
            className="overflow-hidden"
          >
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.12 } }}
              transition={reduce ? { duration: 0 } : { duration: 0.3, ease: EASE_OUT, delay: 0.08 }}
              className="max-w-[60ch] space-y-3 pr-14 pb-6 text-[15px] leading-7 text-(--body)"
            >
              {a}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}


export function Faq() {
  // One question open at a time across every group; the first starts open.
  const [openQuestion, setOpenQuestion] = useState<string | null>(GROUPS[0].items[0].q);
  return (
    <section aria-labelledby="faq-title" className="px-4 py-28 sm:px-6 sm:py-36">
      <div className="mx-auto max-w-[880px]">
        <div className="flex text-center flex-col items-center">
          <div>
            <h2
              id="faq-title"
              className="mt-5 text-[clamp(2rem,4.4vw,3.25rem)] leading-[1.05] font-semibold tracking-[-0.04em] text-balance text-(--ink)"
            >
              Questions, answered
            </h2>
            <p className="mt-5 max-w-[44ch] text-base text-pretty text-(--muted) sm:text-[1.0625rem] sm:leading-7">
              What Cited checks, how it gets answers, and what happens to your data. Still stuck?{" "}
              <a href="#contact" className={LINK}>
                Talk to us
              </a>
              .
            </p>
          </div>
        </div>

        <div className="mt-20 space-y-20 sm:mt-24 sm:space-y-24">
          {GROUPS.map((group) => (
            <div key={group.title}>
              <ul className="mt-8">
                {group.items.map((item, i) => (
                  <Row
                    key={item.q}
                    q={item.q}
                    a={item.a}
                    first={i === 0}
                    nextOpen={openQuestion === group.items[i + 1]?.q}
                    open={openQuestion === item.q}
                    onToggle={() => setOpenQuestion((current) => (current === item.q ? null : item.q))}
                  />
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

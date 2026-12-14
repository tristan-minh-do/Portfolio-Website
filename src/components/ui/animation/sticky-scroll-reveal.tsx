"use client";
import React, { useEffect, useRef, useState } from "react";
import { useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useTransform, motion } from "motion/react";
import { cn } from "@/src/lib/utils";
import { BorderBeam } from "@/src/components/ui/effects/border-beam";
import { Vortex } from "@/src/components/ui/effects/vortex";

// Straight run, one diagonal around 75%, then continue on the offset vertical.
const PROGRESS_LINE = "M 2 0 V 300 L 16 318 V 432";

export const StickyScroll = ({
  content,
  contentClassName,
}: {
  content: {
    title: string;
    description: string;
    content?: React.ReactNode;
  }[];
  contentClassName?: string;
}) => {
  const [activeCard, setActiveCard] = React.useState(0);
  const [scrollPercent, setScrollPercent] = useState(0);
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const progress = useMotionValue(0);
  const dashOffset = useTransform(progress, [0, 1], [1, 0]);
  const gradientId = React.useId().replace(/:/g, "");
  const { scrollYProgress } = useScroll({
    // uncomment line 22 and comment line 23 if you DONT want the overflow container and want to have it change on the entire page scroll
    // target: ref
    container: ref,
    offset: ["start start", "end start"],
  });
  const cardLength = content.length;

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const cardsBreakpoints = content.map((_, index) => index / cardLength);
    const closestBreakpointIndex = cardsBreakpoints.reduce(
      (acc, breakpoint, index) => {
        const distance = Math.abs(latest - breakpoint);
        if (distance < Math.abs(latest - cardsBreakpoints[acc])) {
          return index;
        }
        return acc;
      },
      0,
    );
    setActiveCard(closestBreakpointIndex);
  });

  const backgroundColors = [
    "#0f172a", // slate-900
    "#000000", // black
    "#171717", // neutral-900
  ];
  const linearGradients = [
    "linear-gradient(to bottom right, #06b6d4, #10b981)", // cyan-500 to emerald-500
    "linear-gradient(to bottom right, #ec4899, #6366f1)", // pink-500 to indigo-500
    "linear-gradient(to bottom right, #f97316, #eab308)", // orange-500 to yellow-500
  ];

  const [backgroundGradient, setBackgroundGradient] = useState(
    linearGradients[0],
  );

  useEffect(() => {
    setBackgroundGradient(linearGradients[activeCard % linearGradients.length]);
  }, [activeCard]);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const update = () => {
      const max = element.scrollHeight - element.clientHeight;
      const next = max > 0 ? element.scrollTop / max : 0;
      progress.set(next);
      const percent = Math.round(next * 100);
      setScrollPercent((current) => (current === percent ? current : percent));
    };
    update();
    element.addEventListener("scroll", update, { passive: true });
    return () => element.removeEventListener("scroll", update);
  }, [progress]);

  return (
    <motion.div
      animate={{
        backgroundColor: backgroundColors[activeCard % backgroundColors.length],
      }}
      transition={reduceMotion ? { duration: 0 } : undefined}
      className="relative h-[30rem] overflow-hidden rounded-3xl shadow-md shadow-black/30"
    >
      <Vortex
        backgroundColor="black"
        containerClassName="[&>div:first-child]:mix-blend-screen"
        className="h-full w-full"
      >
        <motion.div
          className="relative flex h-full justify-center space-x-10 overflow-y-auto p-10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          ref={ref}
        >
          <div className="relative flex items-start gap-4 self-start overflow-clip rounded-2xl bg-black/30 px-4 pe-7 md:pe-10 backdrop-blur-xs shadow-[inset_0_0_5px_rgb(255,255,255,0.3),0_10px_10px_2px_rgb(0,0,0,0.3)]">
            <div className="sticky -top-4 -mt-4 h-0 w-5 shrink-0 me-6">
              <svg
                role="progressbar"
                aria-label="Distance to the bottom"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={scrollPercent}
                viewBox="0 0 20 432"
                className="absolute top-0 left-0 h-[calc(30rem-3rem)] w-5"
              >
                <path
                  d={PROGRESS_LINE}
                  fill="none"
                  stroke="rgb(255 255 255 / 0.22)"
                  strokeWidth={1.5}
                  strokeLinejoin="miter"
                  vectorEffect="non-scaling-stroke"
                />
                <motion.path
                  d={PROGRESS_LINE}
                  fill="none"
                  stroke={`url(#${gradientId})`}
                  strokeWidth={1.5}
                  strokeLinejoin="miter"
                  vectorEffect="non-scaling-stroke"
                  pathLength={1}
                  strokeDasharray={1}
                  style={{ strokeDashoffset: dashOffset }}
                />
                <defs>
                  <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.15" />
                    <stop offset="12%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#a855f7" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <div className="max-w-2xl">
              {content.map((item, index) => (
                <div key={item.title + index} className="my-20">
                  <motion.h3
                    initial={{
                      opacity: 0,
                    }}
                    animate={{
                      opacity: activeCard === index ? 1 : 0.3,
                    }}
                    className="type-h3 text-balance text-white"
                  >
                    {item.title}
                  </motion.h3>
                  <BorderBeam className="mt-2 px-4 py-1">
                    <motion.p
                      initial={{
                        opacity: 0,
                      }}
                      animate={{
                        opacity: activeCard === index ? 1 : 0.3,
                      }}
                      className="type-subcaption"
                    >
                      Subheading title
                    </motion.p>
                  </BorderBeam>
                  <motion.p
                    initial={{
                      opacity: 0,
                    }}
                    animate={{
                      opacity: activeCard === index ? 1 : 0.3,
                    }}
                    className="card-p mt-3 max-w-sm text-pretty text-white"
                  >
                    {item.description}
                  </motion.p>
                </div>
              ))}
              <div className="h-40" />
            </div>
          </div>
          <div
            style={{ background: backgroundGradient }}
            className={cn(
              "sticky top-10 hidden h-60 w-80 overflow-hidden rounded-xl shadow-lg bg-white lg:block",
              contentClassName,
            )}
          />
        </motion.div>
      </Vortex>
    </motion.div>
  );
};

/* --- src/components/sections/demos/sticky-scroll-reveal-demo.tsx --- */
const content = [
  {
    title: "Collaborative Editing",
    description:
      "Work together in real time with your team, clients, and stakeholders. Collaborate on documents, share ideas, and make decisions quickly. With our platform, you can streamline your workflow and increase productivity.",
    content: (
      <div className="flex h-full w-full items-center justify-center bg-[linear-gradient(to_bottom_right,var(--cyan-500),var(--emerald-500))] text-white">
        Collaborative Editing
      </div>
    ),
  },
  {
    title: "Collaborative Editing",
    description:
      "Work together in real time with your team, clients, and stakeholders. Collaborate on documents, share ideas, and make decisions quickly. With our platform, you can streamline your workflow and increase productivity.",
    content: (
      <div className="flex h-full w-full items-center justify-center bg-[linear-gradient(to_bottom_right,var(--cyan-500),var(--emerald-500))] text-white">
        Collaborative Editing
      </div>
    ),
  },
  {
    title: "Version control",
    description:
      "Experience real-time updates and never stress about version control again. Our platform ensures that you're always working on the most recent version of your project, eliminating the need for constant manual updates. Stay in the loop, keep your team aligned, and maintain the flow of your work without any interruptions.",
    content: (
      <div className="flex h-full w-full items-center justify-center bg-[linear-gradient(to_bottom_right,var(--orange-500),var(--yellow-500))] text-white">
        Version control
      </div>
    ),
  },
  {
    title: "Running out of content",
    description:
      "Experience real-time updates and never stress about version control again. Our platform ensures that you're always working on the most recent version of your project, eliminating the need for constant manual updates. Stay in the loop, keep your team aligned, and maintain the flow of your work without any interruptions.",
    content: (
      <div className="flex h-full w-full items-center justify-center bg-[linear-gradient(to_bottom_right,var(--cyan-500),var(--emerald-500))] text-white">
        Running out of content
      </div>
    ),
  },
];
export default function StickyScrollRevealDemo() {
  return (
    <div className="w-full py-4">
      <StickyScroll content={content} />
    </div>
  );
}

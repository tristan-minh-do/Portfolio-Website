"use client";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import React, { useEffect, useRef, useState } from "react";

interface TimelineEntry {
  title: string;
  content: React.ReactNode;
}

export const Timeline = ({ data }: { data: TimelineEntry[] }) => {
  const ref = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const dotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const timeline = ref.current;
    if (!timeline) return;

    const measure = () => setHeight(timeline.getBoundingClientRect().height);
    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(timeline);

    return () => observer.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 10%", "end 50%"],
  });

  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  return (
    <div
      className="w-full bg-background font-sans md:px-10"
      ref={containerRef}
    >
      <div className="max-w-7xl mx-auto pt-20 px-4 md:px-8 md:-mb-10 lg:px-10 text-center lg:text-left flex flex-col items-center lg:items-start">
        <h2 className="mb-4 max-w-4xl text-2xl font-normal text-balance text-neutral-700 md:text-4xl lg:text-5xl dark:text-neutral-300">
          Changelog from my journey
        </h2>
        <p className="text-neutral-700 dark:text-neutral-300 text-sm md:text-base max-w-sm">
          I&apos;ve been working on Aceternity for the past 2 years. Here&apos;s
          a timeline of my journey.
        </p>
      </div>

      <div ref={ref} className="relative max-w-7xl mx-auto pb-20">
        {data.map((item, index) => (
          <div
            key={index}
            className="flex justify-start pt-10 md:pt-40 md:gap-10"
          >
            <div className="sticky flex flex-col md:flex-row z-40 items-center top-40 self-start max-w-xs lg:max-w-sm md:w-full">
              <TimelineDot
                index={index}
                timelineRef={ref}
                dotRefs={dotRefs}
                progress={heightTransform}
              />
              <h3 className="hidden font-medium text-balance text-neutral-700 md:block md:pl-20 md:text-4xl lg:text-5xl dark:text-neutral-300">
                {item.title}
              </h3>
            </div>

            <div className="relative pl-20 pr-4 md:pl-4 w-full">
              <h3 className="mb-4 block text-left text-2xl font-medium text-neutral-700 md:hidden dark:text-neutral-300">
                {item.title}
              </h3>
              {item.content}{" "}
            </div>
          </div>
        ))}
        <div
          style={{
            height: height + "px",
          }}
          className="absolute md:left-8 left-8 top-0 overflow-hidden w-[2px] bg-[linear-gradient(to_bottom,var(--tw-gradient-stops))] from-transparent from-[0%] via-neutral-200 dark:via-neutral-700 to-transparent to-[99%]  [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)] "
        >
          <motion.div
            style={{
              height: heightTransform,
              opacity: opacityTransform,
            }}
            className="absolute inset-x-0 top-0 w-[2px] rounded-full bg-gradient-to-b from-blue-500 via-indigo-500 to-purple-500 shadow-[0_0_16px_rgba(99,102,241,0.65)]"
          />
        </div>
      </div>
    </div>
  );
};

function TimelineDot({
  index,
  timelineRef,
  dotRefs,
  progress,
}: {
  index: number;
  timelineRef: React.RefObject<HTMLDivElement | null>;
  dotRefs: React.MutableRefObject<(HTMLDivElement | null)[]>;
  progress: MotionValue<number>;
}) {
  const fill = useTransform(progress, (height) => {
    const timeline = timelineRef.current;
    const center = dotCenter(dotRefs.current[index]);
    if (!timeline || center == null) return 0;

    const tip = timeline.getBoundingClientRect().top + height;
    const lead = 48;
    if (tip >= center) return 1;
    if (tip <= center - lead) return 0;
    return (tip - (center - lead)) / lead;
  });

  const scaleTarget = useTransform(progress, (height) => {
    const timeline = timelineRef.current;
    const center = dotCenter(dotRefs.current[index]);
    if (!timeline || center == null) return 1;

    const tip = timeline.getBoundingClientRect().top + height;
    const next = nextDotCenter(dotRefs.current, index);
    return tip >= center - 4 && tip < next - 4 ? 1.35 : 1;
  });
  const scale = useSpring(scaleTarget, { stiffness: 320, damping: 28, mass: 0.35 });

  return (
    <div
      ref={(node) => {
        dotRefs.current[index] = node;
      }}
      className="h-10 absolute left-3 md:left-3 w-10 rounded-full bg-white dark:bg-black flex items-center justify-center"
    >
      <motion.span style={{ scale }} className="relative block h-4 w-4">
        <span className="absolute inset-0 rounded-full border border-neutral-300 bg-neutral-200 dark:border-neutral-700 dark:bg-neutral-800" />
        <motion.span
          style={{ opacity: fill }}
          className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 shadow-[0_0_12px_rgba(99,102,241,0.75)]"
        />
      </motion.span>
    </div>
  );
}

function dotCenter(dot: HTMLDivElement | null | undefined) {
  if (!dot) return null;
  const box = dot.getBoundingClientRect();
  return box.top + box.height / 2;
}

function nextDotCenter(dots: (HTMLDivElement | null)[], index: number) {
  for (let i = index + 1; i < dots.length; i++) {
    const center = dotCenter(dots[i]);
    if (center != null) return center;
  }
  return Number.POSITIVE_INFINITY;
}

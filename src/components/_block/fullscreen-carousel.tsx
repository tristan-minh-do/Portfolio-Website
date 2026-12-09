"use client";

import { IconArrowLeft, IconArrowRight } from "@tabler/icons-react";
import { useReducedMotion } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";
import { BackgroundGradientAnimation } from "@/src/components/ui/background-gradient-animation";
import { Globe } from "@/src/components/ui/globe";
import { Ripple } from "@/src/components/ui/ripple";
import { ShootingStars } from "@/src/components/ui/shooting-stars";
import { StarsBackground } from "@/src/components/ui/stars-background";
import { IconCloud } from "@/src/components/ui/icon-cloud";
import TerminalDemo from "@/src/components/_block/terminal-demo";
import CompareSliderDemo from "@/src/components/_block/compare-slider";
import ImagesBadgeDemoTwo from "@/src/components/_block/images-badge-demo-2";
import { cn } from "@/src/lib/utils";

type Slide = {
  title: string;
  text: string;
  content?: ReactNode;
};

const SLIDES: Slide[] = [
  {
    title: "Interfaces that explain themselves",
    text: "A product page built to make a complex idea obvious in the first screen.",
    content: (
      <div className="flex h-full w-full -translate-y-5 items-center justify-center [container-type:size] sm:translate-y-0 [&_canvas]:!size-[max(176cqh,min(62cqw,16rem))] sm:[&_canvas]:!size-[176cqh]">
        <IconCloud showControl={false} />
      </div>
    ),
  },
  {
    title: "Launch stories with a point of view",
    text: "Editorial layouts that carry a brand from the headline down to the last detail.",
    content: <TerminalDemo />,
  },
  {
    title: "Work shown at the size it deserves",
    text: "Full-bleed case studies, with the words kept at the bottom where the eye lands last.",
    content: (
      <div className="relative h-full w-full max-sm:-translate-y-7 [&_[class*='container-type:size']]:!overflow-visible [&_[class*='container-type:size']]:!p-0 max-sm:[&_[class*='container-type:size']]:![container-type:normal] max-sm:[&_[class*='1200/630']]:!w-[min(90cqw,calc(15rem*100cqh/21rem))] sm:[&_[class*='1200/630']]:!w-[min(100cqw,calc(100cqh*1.905))]">
        <CompareSliderDemo />
      </div>
    ),
  },
  {
    title: "Quiet type, loud photography",
    text: "The picture takes the screen. The caption only says what the picture cannot.",
    content: (
      <div className="grid h-full w-full grid-cols-2 grid-rows-2 place-items-center md:grid-rows-3">
        {Array.from({ length: 6 }, (_, item) => (
          <div key={item} className={cn(item >= 4 && "hidden md:block")}>
            <ImagesBadgeDemoTwo />
          </div>
        ))}
      </div>
    ),
  },
];

export function FullscreenCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const count = SLIDES.length;
  const slide = SLIDES[index];

  useEffect(() => {
    if (paused || reduceMotion) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % count);
    }, 5000);
    return () => window.clearInterval(id);
  }, [paused, reduceMotion, count]);

  const go = (next: number) => setIndex((next + count) % count);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Selected work"
      className="bg-background relative flex h-[135dvh] w-full flex-col overflow-visible text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="absolute inset-0 overflow-visible">
        <BackgroundGradientAnimation containerClassName="absolute inset-0 z-0 h-full w-full" />
        <StarsBackground className="pointer-events-none" />
        <ShootingStars className="pointer-events-none" />
        <span className="pointer-events-none absolute top-25 left-1/2 z-0 -translate-x-1/2 bg-linear-to-b from-white to-slate-900/10 bg-clip-text text-center text-7xl leading-none font-semibold whitespace-pre-wrap text-transparent sm:text-8xl">
          Globe
        </span>
        <div className="absolute top-28 left-1/2 z-10 aspect-square w-full max-w-150 -translate-x-1/2">
          <Ripple className="![mask-image:none]" mainCircleSize={550} numCircles={6} mainCircleOpacity={0.1}/>
          <Globe />
        </div>
        <div className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(circle_at_50%_200%,rgba(0,0,0,0.2),rgba(255,255,255,0))]" />
      </div>

      <div className="bg-background text-foreground dark:bg-neutral-900 dark:text-white relative z-10 mt-auto flex h-100 shrink-0 flex-col justify-between overflow-visible rounded-t-3xl px-6 py-8 transition-all duration-400 ease-in-out [container-type:size] hover:h-125 sm:px-10 sm:py-10">
        <div className="grid min-h-0 flex-1 grid-cols-1 gap-8 sm:grid-cols-2">
          <div>
            <p className="text-foreground/70 dark:text-white/70 text-xs tracking-[0.18em] uppercase">
              {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
            </p>
            <h2 className="mt-3 max-w-3xl text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
              {slide.title}
            </h2>
            <p className="text-foreground/80 dark:text-white/80 mt-3 line-clamp-2 max-w-xl text-sm sm:text-base">{slide.text}</p>
          </div>
          <div className="flex h-full min-h-0 items-center justify-center overflow-visible pb-5 md:pt-5 [&>div]:h-full [&>div]:max-h-full [&_canvas]:h-full [&_canvas]:w-auto [&>section]:flex [&>section]:h-full [&>section]:w-full [&>section]:items-center [&>section]:py-0 [&>section>div]:flex [&>section>div]:h-full [&>section>div]:min-h-0 [&>section>div]:w-full [&>section>div]:flex-col [&>section>div]:justify-center [&>section>div]:px-0 [&>section>div>div]:flex [&>section>div>div]:max-h-full [&>section>div>div]:min-h-0 [&>section>div>div]:flex-1 [&>section>div>div]:flex-col [&>section_.h-80]:h-auto [&>section_.h-80]:min-h-0 [&>section_.h-80]:flex-1">
            {slide.content}
          </div>
        </div>

        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            {SLIDES.map((item, itemIndex) => (
              <button
                key={item.title}
                type="button"
                aria-label={`Show slide ${itemIndex + 1}`}
                aria-current={itemIndex === index ? "true" : undefined}
                onClick={() => go(itemIndex)}
                className={cn(
                  "h-1.5 rounded-full transition-all",
                  itemIndex === index
                    ? "bg-foreground dark:bg-white w-8"
                    : "bg-foreground/40 hover:bg-foreground/70 dark:bg-white/40 dark:hover:bg-white/70 w-3",
                )}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              aria-label="Previous slide"
              onClick={() => go(index - 1)}
              className="bg-foreground/10 hover:bg-foreground/20 dark:bg-white/10 dark:hover:bg-white/20 flex size-11 items-center justify-center rounded-full backdrop-blur-md"
            >
              <IconArrowLeft className="size-5" />
            </button>
            <button
              type="button"
              aria-label="Next slide"
              onClick={() => go(index + 1)}
              className="bg-foreground/10 hover:bg-foreground/20 dark:bg-white/10 dark:hover:bg-white/20 flex size-11 items-center justify-center rounded-full backdrop-blur-md"
            >
              <IconArrowRight className="size-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

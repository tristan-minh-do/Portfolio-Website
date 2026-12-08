"use client";

import { IconArrowLeft, IconArrowRight } from "@tabler/icons-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { GooeyInput } from "../ui/gooey-input";
import { cn } from "@/src/lib/utils";

const SLIDES = [
  {
    src: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?q=80&w=2400&auto=format&fit=crop",
    title: "Interfaces that explain themselves",
    text: "A product page built to make a complex idea obvious in the first screen.",
  },
  {
    src: "https://images.unsplash.com/photo-1713869791518-a770879e60dc?q=80&w=2400&auto=format&fit=crop",
    title: "Launch stories with a point of view",
    text: "Editorial layouts that carry a brand from the headline down to the last detail.",
  },
  {
    src: "https://images.unsplash.com/photo-1531554694128-c4c6665f59c2?q=80&w=2400&auto=format&fit=crop",
    title: "Work shown at the size it deserves",
    text: "Full-bleed case studies, with the words kept at the bottom where the eye lands last.",
  },
  {
    src: "https://images.unsplash.com/photo-1602081957921-9137a5d6eaee?q=80&w=2400&auto=format&fit=crop",
    title: "Quiet type, loud photography",
    text: "The picture takes the screen. The caption only says what the picture cannot.",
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
      className="flex h-dvh w-full flex-col overflow-hidden bg-black text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative min-h-0 flex-1">
        <AnimatePresence initial={false}>
          <motion.img
            key={slide.src}
            src={slide.src}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.6 }}
          />
        </AnimatePresence>
      </div>

      <div className="relative z-10 -mt-8 flex h-100 hover:h-150 transition-all duration-400 ease-in-out shrink-0 flex-col justify-between overflow-hidden rounded-t-3xl bg-black px-6 py-8 sm:px-10 sm:py-10">
        <div>
          <p className="text-xs tracking-[0.18em] text-white/70 uppercase">
            {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
          </p>
          <h2 className="mt-3 line-clamp-2 max-w-3xl text-3xl font-semibold overflow-visible tracking-tight text-balance sm:text-5xl">
            {slide.title}
          </h2>
          <p className="mt-3 line-clamp-2 max-w-xl text-sm text-white/80 sm:text-base">{slide.text}</p>
        </div>

        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            {SLIDES.map((item, itemIndex) => (
              <button
                key={item.src}
                type="button"
                aria-label={`Show slide ${itemIndex + 1}`}
                aria-current={itemIndex === index ? "true" : undefined}
                onClick={() => go(itemIndex)}
                className={cn(
                  "h-1.5 rounded-full transition-all",
                  itemIndex === index ? "w-8 bg-white" : "w-3 bg-white/40 hover:bg-white/70",
                )}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              aria-label="Previous slide"
              onClick={() => go(index - 1)}
              className="flex size-11 items-center justify-center rounded-full bg-white/15 backdrop-blur-md hover:bg-white/25"
            >
              <IconArrowLeft className="size-5" />
            </button>
            <button
              type="button"
              aria-label="Next slide"
              onClick={() => go(index + 1)}
              className="flex size-11 items-center justify-center rounded-full bg-white/15 backdrop-blur-md hover:bg-white/25"
            >
              <IconArrowRight className="size-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

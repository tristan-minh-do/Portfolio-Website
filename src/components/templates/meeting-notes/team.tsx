"use client";

import { motion, useReducedMotion } from "motion/react";
import { useRef, useState, type CSSProperties } from "react";
import { cn } from "@/src/lib/utils";
import {
  text,
  EASE_OUT,
} from "@/src/components/templates/meeting-notes/ui";

const PHOTOS = [
  { id: "1522071820081-009f0129c71c", caption: "Week one, Lisbon" },
  { id: "1552664730-d307ca884978", caption: "Whiteboard Tuesdays" },
  { id: "1600880292203-757bb62b4baf", caption: "Beta feedback" },
  { id: "1556761175-5973dc0f32e7", caption: "Offsite, Sintra" },
  { id: "1517048676732-d65bc937f952", caption: "Launch planning" },
  { id: "1531482615713-2afd69097998", caption: "Pairing on sync" },
  { id: "1542744173-8e7e53415bb0", caption: "Roadmap review" },
  { id: "1521737604893-d14cc237f11d", caption: "v1.0 shipped" },
  { id: "1553877522-43269d4ea984", caption: "Toronto, winter" },
];

const CENTER = (PHOTOS.length - 1) / 2;

// A fixed range around each photo. A container ref makes Motion rebase x/y
// whenever that box resizes, which drops the photos out of the fan.
const DRAG_LIMITS = { top: -36, right: 240, bottom: 80, left: -240 };

function Polaroid({
  photo,
  index,
  nextLayer,
}: {
  photo: (typeof PHOTOS)[number];
  index: number;
  nextLayer: () => number;
}) {
  const shouldReduceMotion = useReducedMotion();
  const offset = index - CENTER;
  const distance = Math.abs(offset);
  const rotate = offset * 5;
  const y = offset * offset * 5;
  const [layer, setLayer] = useState(10 - distance);
  const [isLifted, setIsLifted] = useState(false);

  return (
    <motion.li
      className={cn(
        "absolute top-4 left-[calc(50%+var(--fan-offset)*var(--fan-step))] w-36 -translate-x-1/2 sm:w-48",
        distance > 2 && "max-sm:hidden",
        !shouldReduceMotion && "cursor-grab active:cursor-grabbing",
      )}
      style={
        {
          "--fan-offset": offset,
          zIndex: isLifted ? 1000 : layer,
        } as CSSProperties
      }
      drag={!shouldReduceMotion}
      dragConstraints={DRAG_LIMITS}
      dragElastic={0.15}
      dragTransition={{ power: 0.2, timeConstant: 200 }}
      whileDrag={{ scale: 1.06 }}
      onHoverStart={() => setIsLifted(true)}
      onHoverEnd={() => setIsLifted(false)}
      onDragStart={() => setIsLifted(true)}
      onDragEnd={() => {
        setLayer(nextLayer());
        setIsLifted(false);
      }}
      transition={{ type: "spring", duration: 0.35, bounce: 0.2 }}
    >
      <motion.div
        className="origin-bottom"
        initial={
          shouldReduceMotion
            ? { opacity: 1, y, rotate }
            : { opacity: 0, y: y + 60, rotate: 0 }
        }
        whileInView={{
          opacity: 1,
          y,
          rotate,
          transition: {
            type: "spring",
            duration: 0.8,
            bounce: 0.2,
            delay: distance * 0.06,
            opacity: { duration: 0.5, ease: EASE_OUT, delay: distance * 0.06 },
          },
        }}
        viewport={{ once: true, amount: 0.3 }}
        whileHover={
          shouldReduceMotion ? undefined : { y: y - 22, rotate: 0, scale: 1.05 }
        }
        transition={{ type: "spring", duration: 0.45, bounce: 0.2 }}
      >
        <figure className="rounded-[3px] bg-white p-2 pb-0 shadow-[0_0_0_1px_oklch(0_0_0/0.06),0_2px_4px_oklch(0_0_0/0.06),0_14px_30px_-12px_oklch(0_0_0/0.3)] select-none">
          <img
            src={`https://images.unsplash.com/photo-${photo.id}?w=480&h=560&q=70&auto=format&fit=crop`}
            alt={`The Parley team: ${photo.caption.toLowerCase()}`}
            width={240}
            height={280}
            loading="lazy"
            draggable={false}
            className="aspect-[6/7] w-full object-cover outline-1 -outline-offset-1 outline-black/10 saturate-[0.8]"
          />
          <figcaption className="py-2.5 text-center text-[0.6875rem] text-neutral-600 sm:py-3 sm:text-xs">
            {photo.caption}
          </figcaption>
        </figure>
      </motion.div>
    </motion.li>
  );
}

export function Team() {
  const topLayer = useRef(20);
  const nextLayer = () => ++topLayer.current;

  return (
    <section
      id="team"
      aria-labelledby="parley-team-heading"
      className="scroll-mt-6 overflow-x-clip px-4 py-20 sm:px-6 sm:py-28"
    >
      <div className="mx-auto max-w-3xl">
        <p className="text-[0.6875rem] font-medium tracking-[0.18em] text-(--m-muted) uppercase">
          About us
        </p>
        <h2
          id="parley-team-heading"
          className={cn(
            text.display,
            "mt-4 max-w-[18ch] text-[2.125rem] leading-[1.1] tracking-[-0.035em] text-balance text-(--m-ink) sm:text-5xl",
          )}
        >
          Made by people who used to take the notes.
        </h2>
      </div>

      <ul
        aria-label="Team photos"
        className="relative mx-auto mt-10 h-64 max-w-5xl [--fan-step:17%] sm:mt-12 sm:h-96 sm:[--fan-step:9.5%]"
      >
        {PHOTOS.map((photo, index) => (
          <Polaroid
            key={photo.id}
            photo={photo}
            index={index}
            nextLayer={nextLayer}
          />
        ))}
      </ul>

      <div className="mx-auto mt-10 flex max-w-3xl flex-col gap-5 sm:mt-12">
        <p className="max-w-[60ch] text-base leading-7 text-pretty text-(--m-muted)">
          We are eleven people in Lisbon and Toronto. Most of us spent years as
          the one typing in the corner of every meeting, half listening. Parley
          is the tool we wanted then: quiet, private, and finished before the
          call ends. We charge for software, not for your data, and we plan to
          keep it that way.
        </p>
        <a
          href="#careers"
          className="inline-flex w-fit items-center gap-1.5 rounded-sm text-sm font-medium text-(--m-ink) underline decoration-(--m-line-strong) underline-offset-4 hover:decoration-(--m-ink) focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--m-ink)"
        >
          We are hiring two engineers
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}

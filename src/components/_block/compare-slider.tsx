"use client";

import { useId, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode, type RefObject } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from "motion/react";
import { cn } from "@/src/lib/utils";

/*
 * How it works:
 * - Two layers of the same size, stacked: `after` underneath, `before` on top,
 *   clipped to the left of the divider. The divider position is one Motion
 *   value (0–100 %); React only re-renders when the whole-percent value of
 *   the slider changes.
 * - Drag anywhere on the card, or the handle: the divider follows the pointer
 *   1:1. A press away from it glides it there on a spring first.
 * - While it moves (all from the divider's smoothed speed):
 *   - the divider bends, its middle leading like a string pulled at the handle;
 *     the reveal edge (a clip polygon on the same curve) and the handle follow
 *     the bend, so line, edge and handle always meet;
 *   - dots spray off the divider in the opposite direction and fade;
 *   - the view the divider moves toward slides a little with it (momentum),
 *     on a slow spring, with a horizontal motion blur and a red / cyan color
 *     split (chromatic aberration) that grow with the slide and settle back;
 * - Keyboard: the handle is a slider (←/→ by 5 %, Shift by 20 %, Home/End).
 * - Reduced motion: no bend, dots, slide, blur or color split; the divider follows.
 */

/** Points down the reveal edge; more points, a smoother curve. */
const EDGE_STEPS = 12;


const DOT_COLORS = ["#4f6bf5", "#e58fa6", "#f2924e", "#ffffff"];

/** Most dots in flight at once. */
const MAX_DOTS = 180;

export function CompareSlider({
  before,
  after,
  initial = 50,
  rounded = 24,
  bend = 18,
  dots = true,
  density = 4,
  drift = 10,
  motionBlur = 6,
  aberration = 3,
  label = "Comparison",
  className,
}: {
  /** Shown left of the divider. */
  before: ReactNode;
  /** Shown right of the divider. */
  after: ReactNode;
  /** Starting divider position, 0–100 (%). */
  initial?: number;
  /** Corner radius of the card in px. */
  rounded?: number;
  /** Largest bend of the divider at its middle, in px. */
  bend?: number;
  /** Spray dots off the divider while it moves. */
  dots?: boolean;
  /** Most dots per frame while the divider moves fast. */
  density?: number;
  /**
   * Momentum: how far (px) both views slide along with the divider while it
   * moves, before they settle back. Give the views a little bleed (or images
   * slightly larger than the card) so no edge shows.
   */
  drift?: number;
  /** Horizontal motion blur of the sliding view at full slide, in px. */
  motionBlur?: number;
  /** Red / cyan color split of the sliding view at full slide, in px. */
  aberration?: number;
  /** Accessible name of the slider. */
  label?: string;
  className?: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const dotLayer = useRef<HTMLDivElement>(null);
  const afterRef = useRef<HTMLDivElement>(null);
  const beforeRef = useRef<HTMLDivElement>(null);
  // Filter ids must be unique per instance (and valid in url(#…)).
  const uid = `cmp${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const reduceMotion = useReducedMotion();
  const [dragging, setDragging] = useState(false);
  const [value, setValue] = useState(initial);
  const lastDot = useRef(0);

  const split = useMotionValue(initial);
  useMotionValueEvent(split, "change", (latest) => setValue(Math.round(latest)));
  const left = useTransform(split, (v) => `${v}%`);

  // Speed of the divider (%/s), smoothed so the bend eases in and out.
  const speed = useSpring(useVelocity(split), { stiffness: 260, damping: 32 });
  // Momentum: only the view the divider moves toward slides (right: `after`, left:
  // `before`), in the same direction and with its speed, then settles back.
  // Its own slower spring, so the slide (and its blur) builds and settles gently.
  const slide = useSpring(useVelocity(split), { stiffness: 90, damping: 26 });
  const shift = useTransform(slide, (v) => (reduceMotion ? 0 : Math.max(-drift, Math.min(drift, v * 0.08))));
  const shiftAfter = useTransform(shift, (x) => Math.max(0, x));
  const shiftBefore = useTransform(shift, (x) => Math.min(0, x));
  // The bend leads the motion: moving right, the middle (where the handle pulls) bows to the right.
  const curve = useTransform(speed, (v) => (reduceMotion ? 0 : Math.max(-bend, Math.min(bend, v * 0.12))));

  // The reveal edge on the same curve: x = split% + curve·4t(1−t) at height t.
  const clip = useTransform([split, curve], ([v, c]: number[]) => {
    const points = ["0 0"];
    for (let i = 0; i <= EDGE_STEPS; i++) {
      const t = i / EDGE_STEPS;
      points.push(`calc(${v}% + ${(c * 4 * t * (1 - t)).toFixed(2)}px) ${(t * 100).toFixed(2)}%`);
    }
    points.push("0 100%");
    return `polygon(${points.join(", ")})`;
  });
  // The line: a quadratic curve whose control point sits at twice the bend (so its middle is at the bend).
  const linePath = useTransform(curve, (c) => `M 40 0 Q ${40 + c * 2} 50 40 100`);
  const handleX = curve; // The middle of the curve, where the handle sits.

  // Dots: a small burst per moving frame (`density`), thrown opposite to the
  // motion, then gone. Capped, so a long fast drag cannot pile up nodes.
  const inFlight = useRef(0);
  useMotionValueEvent(split, "change", () => {
    if (!dots || reduceMotion || density <= 0) return;
    const layer = dotLayer.current;
    const card = cardRef.current;
    const velocity = speed.get();
    if (!layer || !card || Math.abs(velocity) < 25) return;
    const now = performance.now();
    if (now - lastDot.current < 16) return;
    lastDot.current = now;
    const width = card.offsetWidth;
    const height = card.offsetHeight;
    const direction = velocity > 0 ? -1 : 1;
    // More dots the faster it moves: up to `density` per frame.
    const burst = Math.max(1, Math.round(density * Math.min(1, Math.abs(velocity) / 150)));
    for (let i = 0; i < burst && inFlight.current < MAX_DOTS; i++) {
      const t = Math.random();
      const startX = (split.get() / 100) * width + curve.get() * 4 * t * (1 - t);
      const startY = t * height;
      // Mostly small dots, a few larger ones (2–10 px), so the spray has depth.
      const size = 2 + Math.random() ** 2.5 * 8;
      const dot = document.createElement("span");
      dot.style.cssText = `position:absolute;left:0;top:0;width:${size}px;height:${size}px;border-radius:9999px;background:${
        DOT_COLORS[Math.floor(Math.random() * DOT_COLORS.length)]
      };box-shadow:0 0 6px rgb(255 255 255/0.35);pointer-events:none;will-change:transform,opacity;`;
      layer.appendChild(dot);
      inFlight.current++;
      const throwX = direction * (24 + Math.random() * 90 + Math.min(Math.abs(velocity), 400) * 0.12);
      const throwY = (Math.random() - 0.5) * 80;
      animate(
        dot,
        {
          x: [startX - size / 2, startX + throwX],
          y: [startY - size / 2, startY + throwY],
          scale: [1, 0.2],
          opacity: [1, 0],
        },
        // Slow drift out: larger dots travel a little slower, like they are nearer.
        { duration: 1.4 + Math.random() * 0.9 + size * 0.06, ease: [0.16, 1, 0.3, 1] },
      ).then(() => {
        dot.remove();
        inFlight.current--;
      });
    }
  });

  const toPercent = (clientX: number) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect || !rect.width) return split.get();
    return Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100));
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
    const target = toPercent(event.clientX);
    if (Math.abs(target - split.get()) > 2 && !reduceMotion) {
      animate(split, target, { type: "spring", stiffness: 500, damping: 40 });
    } else {
      split.set(target);
    }
  };
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    split.stop();
    split.set(toPercent(event.clientX));
  };
  const end = () => setDragging(false);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? 20 : 5;
    const keys: Record<string, number> = {
      ArrowLeft: split.get() - step,
      ArrowRight: split.get() + step,
      Home: 0,
      End: 100,
    };
    if (!(event.key in keys)) return;
    event.preventDefault();
    const target = Math.min(100, Math.max(0, keys[event.key]));
    if (reduceMotion) split.set(target);
    else animate(split, target, { type: "spring", stiffness: 400, damping: 36 });
  };

  return (
    <motion.div
      ref={cardRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={end}
      onPointerCancel={end}
      style={{ borderRadius: rounded }}
      className={cn(
        "relative isolate cursor-ew-resize touch-pan-y overflow-hidden shadow-[0_24px_60px_rgb(0_0_0/0.22)] select-none",
        className,
      )}
    >
      {/* `after` underneath, `before` on top, cut on the divider's curve. */}
      <SlideEffects id={`${uid}-after`} shift={shiftAfter} drift={drift} blur={motionBlur} split={aberration} target={afterRef} />
      <SlideEffects id={`${uid}-before`} shift={shiftBefore} drift={drift} blur={motionBlur} split={aberration} target={beforeRef} />
      <motion.div ref={afterRef} className="relative" style={{ x: shiftAfter }}>
        {after}
      </motion.div>
      {/* The clip sits on the unmoved layer, so the edge stays on the divider while the view inside slides. */}
      <motion.div className="absolute inset-0" style={{ clipPath: clip, WebkitClipPath: clip }}>
        <motion.div ref={beforeRef} className="size-full" style={{ x: shiftBefore }}>
          {before}
        </motion.div>
      </motion.div>

      {/* Dots thrown off the divider. */}
      <div ref={dotLayer} aria-hidden className="pointer-events-none absolute inset-0 z-20" />

      {/* The divider: a curve that bends with the motion. */}
      <motion.svg
        aria-hidden
        viewBox="0 0 80 100"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-y-0 z-20 h-full w-20 -translate-x-1/2 overflow-visible"
        style={{ left }}
      >
        <motion.path d={linePath} fill="none" stroke="rgb(255 255 255 / 0.8)" strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
      </motion.svg>

      <motion.div
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={value}
        aria-valuetext={`${value}%`}
        onKeyDown={onKeyDown}
        className="absolute top-1/2 z-30 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black/40"
        style={{ left, x: handleX, translateX: "-50%", translateY: "-50%" }}
      >
        <motion.span
          whileHover={reduceMotion ? undefined : { scale: 1.06 }}
          transition={{ type: "spring", stiffness: 500, damping: 28 }}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-neutral-800 shadow-[0_2px_10px_rgb(0_0_0/0.25)] ring-1 ring-black/5"
        >
          <svg viewBox="0 0 24 24" aria-hidden className="size-4" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 7l-5 5 5 5M15 7l5 5-5 5" />
          </svg>
        </motion.span>
      </motion.div>
    </motion.div>
  );
}

/**
 * Motion blur and chromatic aberration for one sliding view, as one SVG filter:
 * a horizontal blur, then red shifted one way and green + blue the other,
 * screened back together (white stays white; edges fringe red and cyan).
 * Both grow with the slide (`shift` / `drift`). The filter is set on the view
 * only while it slides, so a view at rest is drawn with no filter at all.
 */
function SlideEffects({
  id,
  shift,
  drift,
  blur,
  split,
  target,
}: {
  id: string;
  shift: MotionValue<number>;
  drift: number;
  blur: number;
  split: number;
  target: RefObject<HTMLDivElement | null>;
}) {
  const blurRef = useRef<SVGFEGaussianBlurElement>(null);
  const redRef = useRef<SVGFEOffsetElement>(null);
  const cyanRef = useRef<SVGFEOffsetElement>(null);

  useMotionValueEvent(shift, "change", (x) => {
    const element = target.current;
    if (!element) return;
    const amount = drift > 0 ? Math.min(1, Math.abs(x) / drift) : 0;
    if (amount < 0.04 || (blur <= 0 && split <= 0)) {
      element.style.filter = "";
      return;
    }
    const side = Math.sign(x);
    blurRef.current?.setAttribute("stdDeviation", `${(blur * amount).toFixed(2)} 0`);
    // Red leads in the direction of travel, cyan trails.
    redRef.current?.setAttribute("dx", (side * split * amount).toFixed(2));
    cyanRef.current?.setAttribute("dx", (-side * split * amount).toFixed(2));
    element.style.filter = `url(#${id})`;
  });

  return (
    <svg aria-hidden className="pointer-events-none absolute size-0">
      <filter id={id} x="-5%" y="0" width="110%" height="100%" colorInterpolationFilters="sRGB">
        <feGaussianBlur ref={blurRef} in="SourceGraphic" stdDeviation="0 0" result="blurred" />
        <feColorMatrix in="blurred" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="red" />
        <feOffset ref={redRef} in="red" dx="0" result="redShifted" />
        <feColorMatrix in="blurred" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0" result="cyan" />
        <feOffset ref={cyanRef} in="cyan" dx="0" result="cyanShifted" />
        <feBlend in="redShifted" in2="cyanShifted" mode="screen" />
      </filter>
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* Demo: two images of the same size                                          */
/* -------------------------------------------------------------------------- */

const asset = (path: string) => `https://assets.aceternity.com/components/${path}`;

/** An image that fills the card, with a little bleed on each side for the drift. */
function Shot({ src, alt }: { src: string; alt: string }) {
  return (
    // As wide as fits the stage: by width (86%) and by height (the 1200 × 630 shape at 78% height).
    <div className="relative aspect-[1200/630] w-[min(44rem,86cqw,148cqh)]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} draggable={false} className="absolute inset-y-0 -left-3 h-full w-[calc(100%+1.5rem)] max-w-none object-cover" />
    </div>
  );
}

export default function CompareSliderDemo(props: Partial<Parameters<typeof CompareSlider>[0]>) {
  return (
    // A size container, so the card fits the stage it is in (the gallery tile or the full page).
    <div className="absolute inset-0 flex items-center justify-center overflow-visible p-6 [container-type:size]">
      <CompareSlider
        label="Compare two landing pages"
        before={<Shot src={asset("product-landing-page-og.jpg")} alt="A product landing page" />}
        after={<Shot src={asset("inference-landing-page-og.webp")} alt="An inference landing page" />}
        {...props}
      />
    </div>
  );
}

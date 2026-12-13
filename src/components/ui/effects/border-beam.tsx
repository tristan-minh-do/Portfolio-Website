"use client";
import { animate, motion, useMotionTemplate, useMotionValue, useReducedMotion, type MotionStyle } from "motion/react";
import { useEffect, type ReactNode } from "react";
import { cn } from "@/src/lib/utils";

const BEAM_RING_BG =
  "radial-gradient(ellipse calc(24px * var(--beam-w)) calc(28px * var(--beam-h)) at calc(var(--beam-x) * 100%) calc(100% + 2px), rgba(255, 255, 255, 0.38) 0%, rgba(255, 255, 255, 0.12) 30%, transparent 65%), radial-gradient(ellipse calc(36px * var(--beam-w)) calc(36px * var(--beam-h)) at calc(var(--beam-x) * 100%) calc(100% + 2px), rgb(255, 50, 100), transparent), radial-gradient(ellipse calc(30px * var(--beam-w)) calc(32px * var(--beam-h)) at calc(var(--beam-x) * 100% + 39px) calc(100%), rgb(40, 180, 220), transparent), radial-gradient(ellipse calc(33px * var(--beam-w)) calc(28px * var(--beam-h)) at calc(var(--beam-x) * 100% - 36px) calc(100% + 2px), rgb(50, 200, 80), transparent), radial-gradient(ellipse calc(29px * var(--beam-w)) calc(34px * var(--beam-h)) at calc(var(--beam-x) * 100% - 54px) calc(100%), rgb(180, 40, 240), transparent), radial-gradient(ellipse calc(27px * var(--beam-w)) calc(30px * var(--beam-h)) at calc(var(--beam-x) * 100% + 51px) calc(100% - 1px), rgb(255, 160, 30), transparent), radial-gradient(ellipse calc(36px * var(--beam-w)) calc(24px * var(--beam-h)) at calc(var(--beam-x) * 100% + 21px) calc(100% + 1px), rgb(100, 70, 255), transparent), radial-gradient(ellipse calc(30px * var(--beam-w)) calc(22px * var(--beam-h)) at calc(var(--beam-x) * 100% - 21px) calc(100%), rgb(40, 140, 255), transparent), radial-gradient(ellipse calc(25px * var(--beam-w)) calc(28px * var(--beam-h)) at calc(var(--beam-x) * 100% + 66px) calc(100% + 1px), rgb(240, 50, 180), transparent), radial-gradient(ellipse calc(23px * var(--beam-w)) calc(30px * var(--beam-h)) at calc(var(--beam-x) * 100% - 66px) calc(100% - 1px), rgb(30, 185, 170), transparent)";
const BEAM_RING_MASK =
  "radial-gradient(ellipse calc(78px * var(--beam-w)) calc(60px * var(--beam-h)) at calc(var(--beam-x) * 100%) 100%, white 0%, rgba(255, 255, 255, 0.5) 45%, transparent 100%), linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)";
const BEAM_INNER_BG =
  "radial-gradient(ellipse calc(33px * var(--beam-w)) calc(30px * var(--beam-h)) at calc(var(--beam-x) * 100%) calc(100%), rgba(255, 50, 100, 0.48), transparent), radial-gradient(ellipse calc(24px * var(--beam-w)) calc(26px * var(--beam-h)) at calc(var(--beam-x) * 100% + 39px) calc(100% - 3px), rgba(40, 180, 220, 0.42), transparent), radial-gradient(ellipse calc(27px * var(--beam-w)) calc(24px * var(--beam-h)) at calc(var(--beam-x) * 100% - 36px) calc(100%), rgba(50, 200, 80, 0.48), transparent), radial-gradient(ellipse calc(23px * var(--beam-w)) calc(28px * var(--beam-h)) at calc(var(--beam-x) * 100% - 54px) calc(100% - 2px), rgba(180, 40, 240, 0.42), transparent), radial-gradient(ellipse calc(24px * var(--beam-w)) calc(24px * var(--beam-h)) at calc(var(--beam-x) * 100% + 51px) calc(100% - 1px), rgba(255, 160, 30, 0.50), transparent), radial-gradient(ellipse calc(30px * var(--beam-w)) calc(20px * var(--beam-h)) at calc(var(--beam-x) * 100% + 21px) calc(100%), rgba(100, 70, 255, 0.45), transparent), radial-gradient(ellipse calc(25px * var(--beam-w)) calc(18px * var(--beam-h)) at calc(var(--beam-x) * 100% - 21px) calc(100% - 2px), rgba(40, 140, 255, 0.40), transparent), radial-gradient(ellipse calc(21px * var(--beam-w)) calc(24px * var(--beam-h)) at calc(var(--beam-x) * 100% + 66px) calc(100%), rgba(240, 50, 180, 0.45), transparent), radial-gradient(ellipse calc(18px * var(--beam-w)) calc(26px * var(--beam-h)) at calc(var(--beam-x) * 100% - 66px) calc(100% - 1px), rgba(30, 185, 170, 0.52), transparent)";
const BEAM_INNER_MASK =
  "radial-gradient(ellipse calc(78px * var(--beam-w)) calc(60px * var(--beam-h)) at calc(var(--beam-x) * 100%) 100%, white 0%, rgba(255, 255, 255, 0.5) 45%, transparent 100%), linear-gradient(white, transparent 28px, transparent calc(100% - 28px), white), linear-gradient(to right, white, transparent 28px, transparent calc(100% - 28px), white)";
const BEAM_BLOOM_MASK =
  "radial-gradient(ellipse calc(84px * var(--beam-w)) calc(110px * var(--beam-h)) at calc(var(--beam-x) * 100%) 100%, white 0%, rgba(255, 255, 255, 0.5) 35%, transparent 100%)";
const BEAM_BLOOM_BG =
  "radial-gradient(ellipse calc(0.8px * var(--beam-spike) * var(--beam-spike-mul, 1)) calc(92px * var(--beam-h) * var(--beam-spike-mul, 1)) at 8% calc(100% - 2px), rgb(255, 60, 80), rgb(255, 60, 80) 30%, transparent 88%), radial-gradient(ellipse calc(10px * var(--beam-spike2) * var(--beam-spike-mul, 1)) calc(35px * var(--beam-h) * var(--beam-spike-mul, 1)) at 22% calc(100% - 4px), rgba(40, 190, 180, 0.98), rgba(40, 190, 180, 0.49) 50%, transparent 95%), radial-gradient(ellipse calc(2px * (2 - var(--beam-spike)) * var(--beam-spike-mul, 1)) calc(72px * var(--beam-h) * var(--beam-spike-mul, 1)) at 36% calc(100% - 3px), rgb(100, 70, 255), rgba(100, 70, 255, 1) 40%, transparent 90%), radial-gradient(ellipse calc(14px * var(--beam-spike2) * var(--beam-spike-mul, 1)) calc(28px * var(--beam-h) * var(--beam-spike-mul, 1)) at 50% calc(100% - 2px), rgba(255, 170, 40, 0.59), rgba(255, 170, 40, 0.29) 55%, transparent 96%), radial-gradient(ellipse calc(1.2px * (2 - var(--beam-spike2)) * var(--beam-spike-mul, 1)) calc(85px * var(--beam-h) * var(--beam-spike-mul, 1)) at 64% calc(100% - 4px), rgb(50, 200, 100), rgba(50, 200, 100, 1) 35%, transparent 89%), radial-gradient(ellipse calc(7px * var(--beam-spike) * var(--beam-spike-mul, 1)) calc(45px * var(--beam-h) * var(--beam-spike-mul, 1)) at 78% calc(100% - 2px), rgba(200, 50, 240, 0.91), rgba(200, 50, 240, 0.45) 48%, transparent 94%), radial-gradient(ellipse calc(0.6px * (2 - var(--beam-spike)) * var(--beam-spike-mul, 1)) calc(60px * var(--beam-h) * var(--beam-spike-mul, 1)) at 92% calc(100% - 3px), rgb(40, 140, 255), rgba(40, 140, 255, 1) 42%, transparent 91%), radial-gradient(ellipse calc(21px * var(--beam-spike)) calc(15px * var(--beam-spike2)) at calc(var(--beam-x) * 100%) calc(100% + 1px), rgba(255, 255, 255, 1) 0%, rgba(255, 255, 255, 0.9) 20%, rgba(255, 255, 255, 0.5) 50%, transparent 100%), radial-gradient(ellipse calc(42px * var(--beam-w)) calc(40px * var(--beam-h)) at calc(var(--beam-x) * 100%) 100%, rgba(255, 255, 255, 0.3) 0%, rgba(255, 255, 255, 0.12) 25%, rgba(255, 255, 255, 0.03) 55%, transparent 80%)";

const BEAM_TRAVEL = { duration: 3.1, ease: "linear", repeat: Infinity } as const;
const beamLoop = (duration: number) => ({ duration, ease: "easeInOut", repeat: Infinity }) as const;
const BEAM_LAYER =
  "pointer-events-none absolute inset-0 rounded-[inherit] [clip-path:inset(0_round_var(--beam-radius,9999px))]";

/* Border Beam (border-beam by Jakub Krehel), `line` size, colorful, dark
   theme. Same layers and gradients as the package; Motion runs the keyframes. */
export function BorderBeam({
  children,
  className,
  strength = 0.7,
  radius = "9999px",
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
  radius?: string;
}) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0.5);
  const w = useMotionValue(1.5);
  const h = useMotionValue(1);
  const spike = useMotionValue(1);
  const spike2 = useMotionValue(1);
  const edge = useMotionValue(1);
  const opacity = useMotionValue(0);
  const hue = useMotionValue(-13);
  const bloomHue = useMotionValue(-23);

  useEffect(() => {
    if (reduce) {
      opacity.set(1);
      return;
    }
    const runs = [
      animate(x, [0.06, 0.15, 0.25, 0.35, 0.44, 0.5, 0.56, 0.65, 0.75, 0.85, 0.94], BEAM_TRAVEL),
      animate(w, [0.5, 0.8, 1.1, 1.3, 1.45, 1.5, 1.45, 1.3, 1.1, 0.8, 0.5], BEAM_TRAVEL),
      animate(edge, [0, 0, 1, 1, 0, 0], { ...BEAM_TRAVEL, times: [0, 0.125, 0.325, 0.675, 0.875, 1] }),
      animate(h, [0.8, 1.25, 0.85, 1.3, 0.8], { ...beamLoop(4), times: [0, 0.25, 0.55, 0.8, 1] }),
      animate(spike, [0.8, 1.3, 0.9, 1.4, 0.8], beamLoop(4.1)),
      animate(spike2, [1.2, 0.7, 1.4, 0.8, 1.2], beamLoop(5.3)),
      animate(hue, [-13, 13, -13], beamLoop(12)),
      animate(bloomHue, [-23, 23, -23], beamLoop(8)),
      animate(opacity, 1, { duration: 0.6, ease: "easeInOut" }),
    ];
    return () => runs.forEach((run) => run.stop());
  }, [reduce, x, w, h, spike, spike2, edge, opacity, hue, bloomHue]);

  const filter = useMotionTemplate`hue-rotate(${hue}deg) brightness(1.3) saturate(1.2)`;
  const bloomFilter = useMotionTemplate`blur(8px) hue-rotate(${bloomHue}deg) brightness(1.3) saturate(1.2)`;

  return (
    <motion.div
      className={cn("relative inline-block overflow-hidden rounded-full", className)}
      style={
        {
          "--beam-x": x,
          "--beam-w": w,
          "--beam-h": h,
          "--beam-spike": spike,
          "--beam-spike2": spike2,
          "--beam-edge": edge,
          "--beam-opacity": opacity,
          "--beam-strength": strength,
          "--beam-radius": radius,
        } as MotionStyle
      }
    >
      {children}
      <motion.span
        aria-hidden="true"
        className={cn(BEAM_LAYER, "z-[1] shadow-[inset_0_0_9px_1px_rgba(255,255,255,0.1)]")}
        style={{
          background: BEAM_INNER_BG,
          maskImage: BEAM_INNER_MASK,
          WebkitMaskImage: BEAM_INNER_MASK,
          maskComposite: "intersect, add",
          WebkitMaskComposite: "source-in, source-over",
          opacity: "calc(var(--beam-opacity) * var(--beam-edge) * 0.7 * var(--beam-strength))",
          filter,
        }}
      />
      <motion.span
        aria-hidden="true"
        className={cn(BEAM_LAYER, "z-[2] p-px")}
        style={{
          background: BEAM_RING_BG,
          mask: BEAM_RING_MASK,
          WebkitMask: BEAM_RING_MASK,
          maskComposite: "intersect, exclude",
          WebkitMaskComposite: "source-in, xor",
          opacity: "calc(var(--beam-opacity) * var(--beam-edge) * 1.14 * var(--beam-strength))",
          filter,
        }}
      />
      <motion.span
        aria-hidden="true"
        className={cn(BEAM_LAYER, "z-[3]")}
        style={{
          background: BEAM_BLOOM_BG,
          mask: BEAM_BLOOM_MASK,
          WebkitMask: BEAM_BLOOM_MASK,
          opacity: "calc(var(--beam-opacity) * var(--beam-edge) * 0.8 * var(--beam-strength))",
          filter: bloomFilter,
        }}
      />
    </motion.div>
  );
}

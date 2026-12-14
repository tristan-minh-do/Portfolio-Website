"use client";
import { IconArrowRight, IconStarFilled } from "@tabler/icons-react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { Fragment, useRef } from "react";
import { cn } from "@/src/lib/utils";
import { EASE, LANDSCAPE_SRC, TOKENS } from "@/src/components/features/inference/ui";
import { Dashboard } from "@/src/components/features/inference/components";
import { PillButton } from "@/src/components/ui/primitives/pill-button";
import { BorderBeam } from "@/src/components/ui/effects/border-beam";

const _NAV_LINKS = [
  { href: "#features", label: "Features" },
  { href: "#network", label: "Network" },
  { href: "#developers", label: "Developers" },
  { href: "#models", label: "Models" },
  { href: "#pricing", label: "Pricing" },
];

const _LOGOS = [
  { name: "OpenAI", src: "https://assets.aceternity.com/logos/openai.png" },
  { name: "Granola", src: "https://assets.aceternity.com/logos/granola.png" },
  { name: "Character AI", src: "https://assets.aceternity.com/logos/characterai.png" },
  { name: "Hello Patient", src: "https://assets.aceternity.com/logos/hello-patient.png" },
  { name: "Portola", src: "https://assets.aceternity.com/logos/portola.png" },
  { name: "Oracle", src: "https://assets.aceternity.com/logos/oracle.png" },
];

const _focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--paper)";

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const parallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, reduceMotion ? 0 : 140],
  );

  const reveal = (delay: number) => ({
    initial: {
      opacity: 0,
      y: reduceMotion ? 0 : 12,
      filter: reduceMotion ? "blur(0px)" : "blur(10px)",
    },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
    transition: { duration: 0.8, ease: EASE, delay },
  });

  const headline = [["Run", "any", "model,"], ["close", "to", "every", "user"]];

  return (
    <div
      style={TOKENS}
      className="relative isolate min-h-dvh overflow-x-clip bg-(--ink) text-(--paper) scheme-only-dark"
    >

      <section ref={heroRef} className="relative isolate">
        <Landscape y={parallaxY} />

        <div className="relative z-10 flex flex-col items-center px-6 pt-36 text-center sm:pt-44">
          <motion.div {...reveal(0)}>
            <BorderBeam>
              <a
                href="#features"
                className="inline-flex items-center gap-2.5 rounded-full bg-white/10 py-1.5 pr-2.5 pl-3.5 text-[13px] text-white/75 ring-1 ring-white/15 backdrop-blur-sm transition-colors duration-150 hover:bg-white/15"
              >
                <span>Blender plugin is live</span>
                <span aria-hidden="true" className="h-3.5 w-px bg-white/20" />
                <span className="inline-flex items-center gap-0.5 font-medium text-white">
                  See features
                  <svg
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    className="size-3.5"
                  >
                    <path
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9 18a30.6 30.6 0 0 0 5.817-5.49.8.8 0 0 0 0-1.02A30.6 30.6 0 0 0 9 6"
                    />
                  </svg>
                </span>
              </a>
            </BorderBeam>
          </motion.div>

          <h1 className="max-w-[20ch] type-h1 text-balance">
            {headline.map((line, row) => (
              <span key={row}>
                {line.map((word, i) => (
                  <Fragment key={word}>
                    <motion.span
                      {...reveal(0.1 + (row * 3 + i) * 0.06)}
                      className="inline-block"
                    >
                      {word}
                    </motion.span>
                    {i < line.length - 1 && " "}
                  </Fragment>
                ))}
                {row === 0 && (
                  <>
                    {" "}
                    <br className="max-sm:hidden" />
                  </>
                )}
              </span>
            ))}
          </h1>

          <motion.p
            {...reveal(0.55)}
            className="type-p mt-6 max-w-[48ch] text-(--paper)/70"
          >
            Deploy open or custom models on GPUs that scale to zero. We send
            each request to the region nearest your user.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.65 }}
            className="mt-10 flex flex-col items-center gap-6 sm:flex-row sm:gap-8"
          >
            <PillButton href="#get-started" tone="dark">
              Deploy a model
              <IconArrowRight className="size-4 shrink-0" aria-hidden />
            </PillButton>
            <div className="flex items-center gap-3 text-left">
              <IconStarFilled
                aria-hidden
                className="size-5 shrink-0 text-amber-400"
              />
              <p className="text-sm text-(--paper)/60">
                <span className="font-medium text-(--paper)">4.9</span> average
                <br />
                from 1,200+ reviews
              </p>
            </div>
          </motion.div>
        </div>

        <div className="relative z-10 mx-auto mt-16 max-w-6xl px-4 [perspective:1800px] sm:mt-20 sm:px-6">
          <motion.div
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, rotateX: 28, y: 80, scale: 1 }}
            animate={
              reduceMotion
                ? { opacity: 1 }
                : { opacity: 1, rotateX: 0, y: 0, scale: [1, 1.03, 1] }
            }
            transition={
              reduceMotion
                ? { duration: 0.4, delay: 0.3 }
                : {
                  opacity: { duration: 0.6, delay: 0.45, ease: "easeOut" },
                  y: { duration: 1.1, delay: 0.45, ease: EASE },
                  rotateX: { duration: 1.6, delay: 1.35, ease: [0.45, 0, 0.2, 1] },
                  scale: { duration: 2.2, delay: 1.35, times: [0, 0.55, 1], ease: [[0.45, 0, 0.55, 1], [0.33, 1, 0.68, 1]] },
                }
            }
            style={{
              transformOrigin: "50% 100%",
              willChange: "transform, opacity",
              backfaceVisibility: "hidden",
            }}
          >
            <Dashboard />
          </motion.div>
        </div>

      </section>
    </div>
  );
}

function Landscape({
  y,
  className,
}: {
  y: MotionValue<number>;
  className?: string;
}) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      <motion.div style={{ y }} className="absolute inset-x-0 -top-40 bottom-0">
        <img
          src={LANDSCAPE_SRC}
          alt=""
          width={1536}
          height={1024}
          fetchPriority="high"
          className="size-full object-cover object-[center_75%]"
        />
      </motion.div>
      <div className="absolute inset-0 bg-(--ink)/55" />
      <div className="absolute inset-0 bg-(--ink)/40 mix-blend-multiply" />
      <div className="absolute inset-x-0 top-0 h-[58%] bg-linear-to-b from-(--ink) via-(--ink-2)/90 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-linear-to-t from-(--ink) via-(--ink)/70 to-transparent" />
    </div>
  );
}

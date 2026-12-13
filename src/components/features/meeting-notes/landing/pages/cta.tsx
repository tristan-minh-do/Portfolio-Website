"use client";
import { Button, text, logoSrc } from "@/src/components/features/meeting-notes/landing/ui";
import { cn } from "@/src/lib/utils";
import { motion, useReducedMotion, useAnimationFrame, useMotionValue, useTransform } from "motion/react";
import { type CSSProperties } from "react";
import { Avatar } from "@/src/components/features/meeting-notes/landing/components";

import { Inter } from "next/font/google";

const _inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

const ORBIT = [
  { slug: "figma", color: "F24E1E", angle: -10 },
  { slug: "googlemeet", color: "00897B", angle: 35 },
  { slug: "googlecalendar", color: "4285F4", angle: 80 },
  { slug: "linear", color: "5E6AD2", angle: 125 },
  { slug: "notion", color: "000000", dark: "f3f2ef", angle: 170 },
  { slug: "hubspot", color: "FF7A59", angle: 215 },
  { slug: "gmail", color: "EA4335", angle: 262 },
  { slug: "github", color: "181717", dark: "f3f2ef", angle: 308 },
];

const TRUST = ["SOC 2 Type II", "SAML single sign-on", "On-device by default"];

function Orbit() {
  const shouldReduceMotion = useReducedMotion();
  const rotate = useMotionValue(0);
  const counterRotate = useTransform(() => -rotate.get());

  useAnimationFrame((_, delta) => {
    if (shouldReduceMotion) return;
    rotate.set(rotate.get() + (5 * delta) / 1000);
  });

  return (
    <div
      aria-hidden="true"
      className="relative mx-auto aspect-square w-full max-w-80 [--orbit-r:7.25rem] sm:max-w-96 sm:[--orbit-r:9rem]"
    >
      <div className="pointer-events-none absolute inset-0 rounded-3xl bg-[radial-gradient(circle_at_50%_50%,var(--m-glow),transparent_62%)]" />
      <div className="pointer-events-none absolute top-1/2 left-1/2 size-[76%] -translate-1/2 rounded-full border border-dashed border-(--m-line-strong)" />

      <div className="absolute top-1/2 left-1/2 z-10 flex -translate-1/2 items-center">
        <Avatar
          who="priya"
          size={40}
          className="-mr-2 ring-2 ring-(--m-panel)"
        />
        <Avatar
          who="dana"
          size={52}
          className="relative z-10 ring-2 ring-(--m-panel)"
        />
        <Avatar who="sam" size={40} className="-ml-2 ring-2 ring-(--m-panel)" />
      </div>

      <motion.div style={{ rotate }} className="absolute inset-0">
        {ORBIT.map((node) => (
          <div
            key={node.slug}
            className="absolute top-1/2 left-1/2 transform-[translate(-50%,-50%)_rotate(var(--orbit-angle))_translateX(var(--orbit-r))_rotate(calc(var(--orbit-angle)*-1))]"
            style={{ "--orbit-angle": `${node.angle}deg` } as CSSProperties}
          >
            <motion.div style={{ rotate: counterRotate }}>
              <div className="flex size-10 items-center justify-center rounded-[0.875rem] bg-(--m-card) shadow-[0_0_0_1px_var(--m-line),0_6px_16px_oklch(0_0_0/0.06)] sm:size-11">
                <img
                  src={logoSrc(node.slug, node.color)}
                  alt=""
                  className={cn("size-[45%]", node.dark && "dark:hidden")}
                />
                {node.dark ? (
                  <img
                    src={logoSrc(node.slug, node.dark)}
                    alt=""
                    className="hidden size-[45%] dark:block"
                  />
                ) : null}
              </div>
            </motion.div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export function Cta() {
  return (
    <section
      id="teams"
      aria-labelledby="parley-cta-heading"
      className="px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 rounded-[2rem] bg-(--m-panel) p-8 sm:gap-12 sm:p-10 lg:grid-cols-[6fr_5fr] lg:gap-8 lg:p-14">
        <div className="flex flex-col gap-6 sm:gap-7">
          <p className="text-[0.6875rem] font-medium tracking-[0.18em] text-(--m-muted) uppercase">
            Parley for Teams
          </p>
          <h2
            id="parley-cta-heading"
            className={cn(
              text.display,
              "max-w-[16ch] text-[2.125rem] leading-[1.1] tracking-[-0.035em] text-balance text-(--m-ink) sm:text-[2.75rem]",
            )}
          >
            Bring every meeting into one shared memory
          </h2>
          <div className="flex max-w-[48ch] flex-col gap-3 text-base text-pretty text-(--m-muted) sm:text-sm sm:leading-6">
            <p>
              Shared folders, team search, and summaries that land in the tools
              your company already uses.
            </p>
            <p>
              Admins get SSO, retention rules, and audit logs. Every recording
              is still transcribed on each person&rsquo;s own Mac.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <Button href="#contact-sales" variant="outline">
              Talk to sales
            </Button>
            <Button href="#start-trial">Start a team trial</Button>
          </div>
        </div>

        <figure className="flex flex-col items-center gap-6">
          <Orbit />
          <figcaption className="flex flex-wrap justify-center gap-x-2 gap-y-1 text-xs text-(--m-muted)">
            {TRUST.map((label, index) => (
              <span key={label} className="flex items-center gap-2">
                {index > 0 ? <span aria-hidden="true">·</span> : null}
                {label}
              </span>
            ))}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

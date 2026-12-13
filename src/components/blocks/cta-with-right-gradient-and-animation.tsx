"use client";

import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/src/lib/utils";

type LogoNode = {
  name: string;
  slug: string;
  brandColor: string;
  tone: "light" | "dark";
  angle: number;
};

const ORBIT_NODES: LogoNode[] = [
  {
    name: "Google",
    slug: "google",
    brandColor: "4285F4",
    tone: "light",
    angle: -8,
  },
  {
    name: "Figma",
    slug: "figma",
    brandColor: "F24E1E",
    tone: "light",
    angle: 38,
  },
  {
    name: "Discord",
    slug: "discord",
    brandColor: "5865F2",
    tone: "light",
    angle: 86,
  },
  {
    name: "Linear",
    slug: "linear",
    brandColor: "5E6AD2",
    tone: "light",
    angle: 132,
  },
  {
    name: "Notion",
    slug: "notion",
    brandColor: "000000",
    tone: "dark",
    angle: 176,
  },
  {
    name: "GitHub",
    slug: "github",
    brandColor: "181717",
    tone: "dark",
    angle: 218,
  },
  {
    name: "Stripe",
    slug: "stripe",
    brandColor: "635BFF",
    tone: "light",
    angle: 262,
  },
  {
    name: "Zoom",
    slug: "zoom",
    brandColor: "0B5CFF",
    tone: "light",
    angle: 308,
  },
];

const TEAM = [
  {
    name: "Teammate one",
    src: "https://assets.aceternity.com/avatars/1.webp",
  },
  {
    name: "Teammate two",
    src: "https://assets.aceternity.com/avatars/2.webp",
  },
  {
    name: "Teammate three",
    src: "https://assets.aceternity.com/avatars/3.webp",
  },
] as const;

function LogoMark({ node }: { node: LogoNode }) {
  const lightSrc = `https://cdn.simpleicons.org/${node.slug}/${node.brandColor}`;

  if (node.tone !== "dark") {
    return (
      <img
        src={lightSrc}
        alt=""
        width={28}
        height={28}
        draggable={false}
        className="size-[55%] object-contain select-none"
      />
    );
  }

  return (
    <>
      <img
        src={lightSrc}
        alt=""
        width={28}
        height={28}
        draggable={false}
        className="size-[55%] object-contain select-none dark:hidden"
      />
      <img
        src={`https://cdn.simpleicons.org/${node.slug}/f5f5f4`}
        alt=""
        width={28}
        height={28}
        draggable={false}
        className="hidden size-[55%] object-contain select-none dark:block"
      />
    </>
  );
}

const PRESS = { scale: 0.96 } as const;
const PRESS_TRANSITION = {
  duration: 0.12,
  ease: [0.23, 1, 0.32, 1] as const,
};

function OrbitDiagram() {
  const rotate = useMotionValue(0);
  const counterRotate = useTransform(() => -rotate.get());
  const shouldReduceMotion = useReducedMotion();

  useAnimationFrame((_, delta) => {
    if (shouldReduceMotion) {
      return;
    }

    rotate.set(rotate.get() + (5.5 * delta) / 1000);
  });

  return (
    <div
      aria-hidden="true"
      className="relative mx-auto aspect-square w-full max-w-80 [--meeh-blue:#eaf3f8] [--meeh-lavender:#ede7f3] [--meeh-peach:#f6e9e3] [--orbit-r:7.5rem] sm:max-w-96 sm:[--orbit-r:9.25rem] dark:[--meeh-blue:#2a3a48] dark:[--meeh-lavender:#3a3348] dark:[--meeh-peach:#4a3a36]"
    >
      <div className="pointer-events-none absolute inset-0 rounded-3xl bg-[radial-gradient(ellipse_100%_90%_at_12%_16%,var(--meeh-blue),transparent_58%),radial-gradient(ellipse_90%_80%_at_94%_22%,var(--meeh-peach),transparent_52%),radial-gradient(ellipse_90%_90%_at_78%_96%,var(--meeh-lavender),transparent_58%),linear-gradient(160deg,var(--meeh-blue),var(--meeh-peach)_48%,var(--meeh-lavender))]" />
      <div className="pointer-events-none absolute top-1/2 left-1/2 size-[78%] -translate-1/2 rounded-full border border-dashed border-(--cta-ink)/28 dark:border-white/25" />

      <div className="absolute top-1/2 left-1/2 z-10 flex -translate-1/2 items-center">
        {TEAM.map((person, index) => (
          <img
            key={person.name}
            src={person.src}
            alt=""
            width={56}
            height={56}
            className={cn(
              "rounded-full object-cover outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10",
              index === 1
                ? "relative z-10 size-14 ring-2 ring-(--cta-card)"
                : "size-11 ring-2 ring-(--cta-card)",
              index === 0 && "-mr-2.5",
              index === 2 && "-ml-2.5",
            )}
          />
        ))}
      </div>

      <motion.div style={{ rotate }} className="absolute inset-0">
        {ORBIT_NODES.map((node) => (
          <div
            key={node.name}
            className="absolute top-1/2 left-1/2 transform-[translate(-50%,-50%)_rotate(var(--orbit-angle))_translateX(var(--orbit-r))_rotate(calc(var(--orbit-angle)*-1))]"
            style={{ "--orbit-angle": `${node.angle}deg` } as CSSProperties}
          >
            <motion.div style={{ rotate: counterRotate }}>
              <div className="flex size-10 items-center justify-center rounded-[0.875rem] bg-(--cta-card) shadow-[0_0_0_1px_oklch(0_0_0/0.06),0_6px_16px_oklch(0_0_0/0.06)] sm:size-11 dark:shadow-[0_0_0_1px_oklch(1_0_0/0.08)]">
                <LogoMark node={node} />
              </div>
            </motion.div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

function CtaButton({
  href,
  children,
  variant,
}: {
  href: string;
  children: ReactNode;
  variant: "solid" | "outline";
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.a
      href={href}
      whileTap={shouldReduceMotion ? undefined : PRESS}
      transition={PRESS_TRANSITION}
      className={cn(
        "relative inline-flex min-h-11 items-center justify-center rounded-full px-3.5 py-2 text-base font-medium sm:min-h-9 sm:py-1.5 sm:text-sm",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--cta-ink)",
        variant === "solid" && "bg-(--cta-ink) text-(--cta-card)",
        variant === "outline" &&
          "bg-transparent text-(--cta-ink) shadow-[0_0_0_1px_oklch(0.28_0.02_67/0.22)] dark:shadow-[0_0_0_1px_oklch(1_0_0/0.18)]",
      )}
    >
      {children}
      <span
        aria-hidden="true"
        className="pointer-fine:hidden absolute top-1/2 left-1/2 size-[max(100%,2.75rem)] -translate-1/2"
      />
    </motion.a>
  );
}

export default function CTAWithRightGradientAndAnimation() {
  return (
    <section
      id="hiring"
      aria-labelledby="hiring-cta-heading"
      className="overflow-visible bg-background py-16 scheme-light antialiased selection:bg-(--cta-ink)/10 selection:text-(--cta-ink) sm:py-20 [--cta-card:#ffffff] [--cta-ink:#1c1917] [--cta-muted:#78716c] [--cta-paper:#f5f5f4] dark:scheme-dark dark:[--cta-card:#1c1917] dark:[--cta-ink:#f5f5f4] dark:[--cta-muted:#a8a29e] dark:[--cta-paper:#0c0a09]"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-10 overflow-visible rounded-[2rem] bg-(--cta-card) p-8 shadow-[0_0_0_1px_oklch(0.28_0.02_67/0.06),0_18px_50px_-20px_oklch(0.28_0.02_67/0.18)] sm:gap-12 sm:p-10 lg:grid-cols-[6fr_5fr] lg:gap-8 lg:p-14 dark:shadow-none dark:inset-ring dark:inset-ring-white/8">
          <div className="flex flex-col gap-6 sm:gap-7">
            <p className="text-[0.6875rem] font-medium tracking-[0.18em] text-(--cta-muted) uppercase">
              Recruiting
            </p>
            <h2
              id="hiring-cta-heading"
              className="max-w-[16ch] text-3xl font-semibold tracking-tight text-balance text-(--cta-ink) sm:text-4xl lg:text-[2.5rem]"
            >
              Keep every hire on one board
            </h2>
            <div className="flex max-w-[48ch] flex-col gap-3 text-base text-pretty text-(--cta-muted) sm:text-sm sm:leading-6">
              <p>
                Open a requisition in a day. Drop the sheet that only one
                recruiter can read.
              </p>
              <p>
                Hiring managers, interviewers, and the tools they already use
                sit in one place. Scorecards, feedback, and offer status stay
                with the role.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <CtaButton href="#contact-sales" variant="outline">
                Contact sales
              </CtaButton>
              <CtaButton href="#start-hiring" variant="solid">
                Start hiring
              </CtaButton>
            </div>
          </div>

          <figure className="min-w-0 overflow-visible">
            <OrbitDiagram />
            <figcaption className="sr-only">
              A hiring team sits at the center of a ring of company logos.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

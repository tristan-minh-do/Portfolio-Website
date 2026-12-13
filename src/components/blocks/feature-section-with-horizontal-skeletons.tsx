"use client";
import React, {
  useId,
  useRef,
  useImperativeHandle,
  useEffect,
  useState,
  useMemo,
} from "react";
import { motion, Easing, useAnimate } from "motion/react";
import { Lock } from "lucide-react";
import { cn } from "@/src/lib/utils";
import { createMap } from "svg-dotted-map";

export default function FeatureSectionWithHorizontalSkeletons() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-30 md:px-8 md:pt-10 lg:pt-20 pt-8">
      <div className="mx-auto mb-16 max-w-2xl text-center">
        <Heading as="h2" className="mb-4">
          Deploy agents across every platform
        </Heading>
        <Subheading className="text-balance">
          Your AI agents work seamlessly on mobile, desktop, and tablet. Monitor
          and orchestrate from anywhere.
        </Subheading>
      </div>

      {/* Animated beam row - visible only on lg screens */}
      <div className="relative mx-auto mb-8 hidden h-12 w-full items-center lg:flex">
        <div className="relative flex h-full w-full items-center">
          <div className="absolute top-1/2 left-[calc(100%/6)] z-10 -translate-x-1/2 -translate-y-1/2">
            <BeamCircle />
          </div>
          <div className="absolute top-1/2 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
            <BeamCircle />
          </div>
          <div className="absolute top-1/2 left-[calc(500%/6)] z-10 -translate-x-1/2 -translate-y-1/2">
            <BeamCircle />
          </div>
          <div className="absolute top-1/2 left-[calc(100%/6)] w-[calc(200%/6)] -translate-y-1/2">
            <AnimatedBeamPathIllustration />
          </div>
          <div className="absolute top-1/2 left-[calc(300%/6)] w-[calc(200%/6)] -translate-y-1/2">
            <AnimatedBeamPathIllustration delay={1.4} />
          </div>
        </div>
      </div>

      {/* Device skeletons row */}
      <div className="mx-auto grid w-full grid-cols-1 items-center gap-10 sm:gap-20 lg:gap-30 overflow-hidden py-4 lg:grid-cols-3 md:flex-row md:items-center md:justify-center md:py-10">
        <FeatureItem>
          <IPhoneSkeleton />
          <FeatureTitle>Agents in your pocket</FeatureTitle>
          <FeatureDescription>
            Monitor workflows and receive real-time alerts on the go.
          </FeatureDescription>
        </FeatureItem>

        <FeatureItem>
          <MacbookSkeleton />
          <FeatureTitle>Full control at your desk</FeatureTitle>
          <FeatureDescription>
            Build, debug, and deploy agents with powerful desktop tools.
          </FeatureDescription>
        </FeatureItem>

        <FeatureItem>
          <IPadSkeleton />
          <FeatureTitle>Orchestrate from anywhere</FeatureTitle>
          <FeatureDescription>
            Manage complex workflows with touch-friendly dashboards.
          </FeatureDescription>
        </FeatureItem>
      </div>

      {/* Additional feature blocks */}
      <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-3">
        <FeatureBlock
          icon={<SecuritySkeleton />}
          title="Enterprise-grade security"
          description="End-to-end encryption and SOC 2 compliance ensure your agent data stays protected across all devices."
        />
        <FeatureBlock
          icon={<EdgeComputing />}
          title="Edge computing ready"
          description="Deploy agents closer to your users with our global edge network for ultra-low latency responses."
        />
        <FeatureBlock
          icon={<Compliance />}
          title="SOC2 and HIPAA compliant"
          description="Built-in encryption and compliance features ensure your agent data stays protected across all devices."
        />
      </div>
    </section>
  );
}

function FeatureItem({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      whileHover="animate"
      initial="initial"
      className="flex min-w-60 flex-col items-center"
    >
      {children}
    </motion.div>
  );
}

function BeamCircle() {
  return (
    <div className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-neutral-200 dark:bg-neutral-700">
      <div className="size-2 rounded-full bg-blue-500" />
    </div>
  );
}

function FeatureTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mt-6 text-center text-base font-medium text-neutral-700 dark:text-neutral-100">
      {children}
    </h3>
  );
}

function FeatureDescription({ children }: { children: React.ReactNode }) {
  return (
    <p className="mx-auto mt-2 max-w-xs text-center text-sm text-balance text-neutral-500 dark:text-neutral-400">
      {children}
    </p>
  );
}

function FeatureBlock({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="group rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5 dark:bg-neutral-900 dark:ring-white/10">
      <div className="relative flex min-h-40 items-center justify-center mask-radial-from-20%">
        {/* <Scales size={8} className="-z-1 rounded-lg" /> */}
        {icon}
      </div>
      <h3 className="mt-4 text-sm font-medium text-neutral-700 dark:text-white">
        {title}
      </h3>
      <p className="mt-2 text-sm text-balance text-neutral-600 dark:text-neutral-400">
        {description}
      </p>
    </div>
  );
}

type HeadingTag = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  as?: HeadingTag;
  children: React.ReactNode;
}

export function Heading({
  as: Tag = "h1",
  children,
  className,
  ...props
}: HeadingProps) {
  return (
    <Tag
      className={cn(
        "text-4xl text-balance text-neutral-700 md:text-4xl lg:text-5xl dark:text-neutral-300",
        className,
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}

type SubheadingTag = "p" | "span" | "div";

interface SubheadingProps extends React.HTMLAttributes<HTMLElement> {
  tag?: SubheadingTag;
  children: React.ReactNode;
}

export function Subheading({
  tag: Tag = "p",
  children,
  className,
  ...props
}: SubheadingProps) {
  return (
    <Tag
      className={cn(
        "text-sm text-neutral-600 md:text-base lg:text-lg dark:text-neutral-400",
        className,
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}

export function AnimatedBeamPathIllustration({
  delay = 0,
}: {
  delay?: number;
}) {
  const path = "M 0 40 L 100 40 L 200 15 L 400 15 L 500 40 L 600 40";
  const id = useId();

  const fadeMaskId = `fadeMask-${id}`;
  const beamGradientId = `beamGradient-${id}`;
  const glowId = `glow-${id}`;
  const fadeEndsMaskId = `fadeEndsMask-${id}`;
  const beamFadeGradientId = `beamFadeGradient-${id}`;
  const beamMaskId = `beamMask-${id}`;

  return (
    <div className="flex h-full w-full shrink-0 items-center justify-center overflow-visible [--beam-color-1:var(--color-blue-500)] [--beam-color-2:var(--color-blue-500)] [--beam-color-3:var(--color-blue-500)] [--path-color:var(--color-neutral-300)] dark:[--beam-color-1:var(--color-blue-500)] dark:[--beam-color-2:var(--color-blue-500)] dark:[--beam-color-3:var(--color-blue-500)] dark:[--path-color:var(--color-neutral-700)]">
      <svg
        className="h-12 w-full"
        viewBox="0 0 600 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id={fadeMaskId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="white" />
            <stop offset="100%" stopColor="white" />
          </linearGradient>

          <linearGradient id={beamGradientId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="transparent" />
            <stop offset="30%" stopColor="var(--beam-color-1)" />
            <stop offset="50%" stopColor="var(--beam-color-2)" />
            <stop offset="70%" stopColor="var(--beam-color-3)" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>

          <filter id={glowId} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <mask id={fadeEndsMaskId}>
            <rect
              x="0"
              y="0"
              width="600"
              height="80"
              fill={`url(#${fadeMaskId})`}
            />
          </mask>

          <linearGradient
            id={beamFadeGradientId}
            gradientUnits="userSpaceOnUse"
            x1="0"
            y1="0"
            x2="600"
            y2="0"
          >
            <motion.stop
              offset="0%"
              stopColor="black"
              animate={{
                offset: ["-25%", "100%"],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "linear",
                repeatDelay: 1,
                delay,
              }}
            />
            <motion.stop
              offset="5%"
              stopColor="white"
              animate={{
                offset: ["-20%", "105%"],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "linear",
                repeatDelay: 1,
                delay,
              }}
            />
            <motion.stop
              offset="15%"
              stopColor="white"
              animate={{
                offset: ["-10%", "115%"],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "linear",
                repeatDelay: 1,
                delay,
              }}
            />
            <motion.stop
              offset="20%"
              stopColor="black"
              animate={{
                offset: ["-5%", "120%"],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "linear",
                repeatDelay: 1,
                delay,
              }}
            />
          </linearGradient>

          <mask id={beamMaskId}>
            <path
              d={path}
              stroke={`url(#${beamFadeGradientId})`}
              strokeWidth="6"
              strokeLinecap="round"
              fill="none"
            />
          </mask>
        </defs>

        <g mask={`url(#${fadeEndsMaskId})`}>
          <path
            d={path}
            stroke="var(--path-color)"
            strokeWidth="2"
            strokeDasharray="1 6"
            strokeLinecap="round"
            fill="none"
          />

          <g filter={`url(#${glowId})`}>
            <path
              d={path}
              stroke={`url(#${beamGradientId})`}
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="1 6"
              fill="none"
              mask={`url(#${beamMaskId})`}
            />
          </g>
        </g>
      </svg>
    </div>
  );
}

interface DynamicIslandHandle {
  start: () => void;
  reset: () => void;
}

const SPRING_OPTIONS = {
  type: "spring" as const,
  stiffness: 500,
  damping: 40,
};

const SCREEN_CONTENT_VARIANTS = {
  initial: { opacity: 0, filter: "blur(8px)" },
  animate: { opacity: 1, filter: "blur(0px)" },
};

interface DynamicIslandConfig {
  initialWidth: number;
  loadingWidth: number;
  doneWidth: number;
  doneContent: React.ReactNode;
}

function DynamicIsland({
  ref,
  config,
}: {
  ref: React.Ref<DynamicIslandHandle>;
  config: DynamicIslandConfig;
}) {
  const id = useId();
  const [scope, animate] = useAnimate();
  const hasAnimatedRef = useRef(false);

  const idleId = `idle-${id}`;
  const loadingId = `loading-${id}`;
  const doneId = `done-${id}`;

  const reset = () => {
    hasAnimatedRef.current = false;
    animate(
      scope.current,
      { width: config.initialWidth, height: 10, borderRadius: 5 },
      SPRING_OPTIONS,
    );
    animate(`#${CSS.escape(idleId)}`, { opacity: 1 }, { duration: 0.15 });
    animate(`#${CSS.escape(loadingId)}`, { opacity: 0 }, { duration: 0.1 });
    animate(`#${CSS.escape(doneId)}`, { opacity: 0 }, { duration: 0.1 });
  };

  const start = async () => {
    if (hasAnimatedRef.current) return;
    hasAnimatedRef.current = true;

    await animate(`#${CSS.escape(idleId)}`, { opacity: 0 }, { duration: 0.1 });
    animate(
      scope.current,
      { width: config.loadingWidth, height: 10, borderRadius: 5 },
      SPRING_OPTIONS,
    );
    await animate(
      `#${CSS.escape(loadingId)}`,
      { opacity: 1 },
      { duration: 0.15 },
    );
    await new Promise((r) => setTimeout(r, 1000));
    await animate(
      `#${CSS.escape(loadingId)}`,
      { opacity: 0 },
      { duration: 0.1 },
    );
    animate(
      scope.current,
      { width: config.doneWidth, height: 10, borderRadius: 5 },
      SPRING_OPTIONS,
    );
    await animate(
      `#${CSS.escape(doneId)}`,
      { opacity: 1 },
      { duration: 0.15, delay: 0.1 },
    );
  };

  useImperativeHandle(ref, () => ({ start, reset }));

  return (
    <div className="flex w-full items-start justify-center pt-1.5">
      <div
        ref={scope}
        className="relative overflow-hidden bg-black"
        style={{ width: config.initialWidth, height: 10, borderRadius: 5 }}
      >
        <div
          id={idleId}
          className="absolute inset-0 flex items-center justify-center"
          style={{ opacity: 1 }}
        >
          <div className="flex items-center gap-0.5">
            <div className="h-1 w-1 rounded-full bg-neutral-700" />
            <div className="h-0.5 w-0.5 rounded-full bg-neutral-600" />
          </div>
        </div>
        <div
          id={loadingId}
          className="absolute inset-0 flex items-center justify-center"
          style={{ opacity: 0 }}
        >
          <MiniLoadingDots />
        </div>
        <div
          id={doneId}
          className="absolute inset-0 flex items-center justify-center"
          style={{ opacity: 0 }}
        >
          {config.doneContent}
        </div>
      </div>
    </div>
  );
}

const IPHONE_ISLAND_CONFIG: DynamicIslandConfig = {
  initialWidth: 28,
  loadingWidth: 16,
  doneWidth: 40,
  doneContent: (
    <span className="text-[3px] leading-none font-medium text-white">
      Connected
    </span>
  ),
};

const MACBOOK_ISLAND_CONFIG: DynamicIslandConfig = {
  initialWidth: 28,
  loadingWidth: 16,
  doneWidth: 48,
  doneContent: (
    <>
      <span className="text-[3px] leading-none font-medium text-white">
        Airpods Connected
      </span>
      <div className="ml-0.5 flex h-1 w-2 items-center rounded-xs border border-green-500">
        <div className="h-full w-[85%] bg-green-500" />
      </div>
    </>
  ),
};

const IPAD_ISLAND_CONFIG: DynamicIslandConfig = {
  initialWidth: 32,
  loadingWidth: 18,
  doneWidth: 44,
  doneContent: (
    <span className="text-[3px] leading-none font-medium text-white">
      Connected
    </span>
  ),
};

export function IPhoneSkeleton() {
  const dynamicIslandRef = useRef<DynamicIslandHandle>(null);

  return (
    <motion.div
      onHoverStart={() => dynamicIslandRef.current?.start()}
      onHoverEnd={() => dynamicIslandRef.current?.reset()}
    >
      <div className="relative mx-auto w-24">
        <div className="absolute top-10 -left-[2px] flex flex-col gap-1.5">
          <div className="h-2.5 w-[2px] rounded-l-sm bg-neutral-300 dark:bg-neutral-600" />
          <div className="h-4 w-[2px] rounded-l-sm bg-neutral-300 dark:bg-neutral-600" />
          <div className="h-4 w-[2px] rounded-l-sm bg-neutral-300 dark:bg-neutral-600" />
        </div>
        <div className="absolute top-14 -right-[2px]">
          <div className="h-6 w-[2px] rounded-r-sm bg-neutral-300 dark:bg-neutral-600" />
        </div>

        <div className="rounded-[1.25rem] bg-neutral-200 p-1 shadow-sm ring-1 shadow-black/5 ring-black/5 dark:bg-neutral-700 dark:shadow-white/5 dark:ring-white/10">
          <div className="relative h-40 w-full overflow-hidden rounded-[1rem] bg-white dark:bg-neutral-900">
            <motion.div
              variants={SCREEN_CONTENT_VARIANTS}
              transition={{ duration: 0.3, ease: "easeOut", delay: 0.2 }}
              className="absolute inset-0"
            >
              <img
                src="https://assets.aceternity.com/components/flipping-images-with-bar.webp"
                alt="Screen"
                width={600}
                height={600}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 top-0 z-10">
                <DynamicIsland
                  ref={dynamicIslandRef}
                  config={IPHONE_ISLAND_CONFIG}
                />
              </div>
            </motion.div>
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-1.5 mx-auto h-0.5 w-8 rounded-full bg-neutral-400 dark:bg-neutral-500" />
      </div>
    </motion.div>
  );
}

export function MacbookSkeleton() {
  const dynamicIslandRef = useRef<DynamicIslandHandle>(null);

  const lidVariants = {
    initial: { rotateX: -60 },
    animate: { rotateX: 20 },
  };

  const LID_TRANSITION = {
    duration: 0.98,
    ease: [0.901, 0.016, 0, 1.032] as Easing,
  };

  return (
    <motion.div
      onHoverStart={() => dynamicIslandRef.current?.start()}
      onHoverEnd={() => dynamicIslandRef.current?.reset()}
    >
      <div className="mx-auto w-80 perspective-distant">
        <motion.div
          style={{ transformOrigin: "bottom" }}
          variants={lidVariants}
          transition={LID_TRANSITION}
          className="mx-auto h-44 w-[90%] rounded-tl-lg rounded-tr-lg bg-neutral-200 p-1.5 shadow-sm ring-1 shadow-black/5 ring-black/5 dark:bg-neutral-700 dark:shadow-white/5 dark:ring-white/10"
        >
          <div className="relative h-full w-full overflow-hidden rounded-tl rounded-tr-lg rounded-br-sm rounded-bl-sm bg-white dark:bg-neutral-900">
            <motion.div
              variants={SCREEN_CONTENT_VARIANTS}
              transition={{ duration: 0.3, ease: "easeOut", delay: 0.5 }}
              className="absolute inset-0"
            >
              <img
                src="https://assets.aceternity.com/components/flipping-images-with-bar.webp"
                alt="Screen"
                width={600}
                height={600}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 top-0 z-10">
                <DynamicIsland
                  ref={dynamicIslandRef}
                  config={MACBOOK_ISLAND_CONFIG}
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
        <div className="relative h-3.5 w-full rounded-tl-md rounded-tr-md rounded-br-3xl rounded-bl-3xl bg-linear-to-b from-neutral-200 to-neutral-300 shadow-[0px_1px_0px_0px_rgba(0,0,0,0.05)_inset] dark:from-neutral-600 dark:to-neutral-800">
          <div className="absolute inset-x-0 top-0 mx-auto h-1.5 w-12 rounded-br-sm rounded-bl-sm bg-neutral-400 dark:bg-neutral-500" />
        </div>
      </div>
    </motion.div>
  );
}

export function IPadSkeleton() {
  const dynamicIslandRef = useRef<DynamicIslandHandle>(null);

  return (
    <motion.div
      onHoverStart={() => dynamicIslandRef.current?.start()}
      onHoverEnd={() => dynamicIslandRef.current?.reset()}
    >
      <div className="relative mx-auto w-56">
        <div className="absolute top-6 -right-[2px] flex flex-col gap-1.5">
          <div className="h-5 w-[2px] rounded-r-sm bg-neutral-300 dark:bg-neutral-600" />
          <div className="h-5 w-[2px] rounded-r-sm bg-neutral-300 dark:bg-neutral-600" />
        </div>
        <div className="absolute -top-[2px] right-10">
          <div className="h-[2px] w-6 rounded-t-sm bg-neutral-300 dark:bg-neutral-600" />
        </div>

        <div className="rounded-[1rem] bg-neutral-200 p-1 shadow-sm ring-1 shadow-black/5 ring-black/5 dark:bg-neutral-700 dark:shadow-white/5 dark:ring-white/10">
          <div className="relative h-36 w-full overflow-hidden rounded-[0.75rem] bg-white dark:bg-neutral-900">
            <motion.div
              variants={SCREEN_CONTENT_VARIANTS}
              transition={{ duration: 0.3, ease: "easeOut", delay: 0.2 }}
              className="absolute inset-0"
            >
              <img
                src="https://assets.aceternity.com/components/flipping-images-with-bar.webp"
                alt="Screen"
                width={600}
                height={600}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-x-0 top-0 z-10">
                <DynamicIsland
                  ref={dynamicIslandRef}
                  config={IPAD_ISLAND_CONFIG}
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function MiniLoadingDots() {
  return (
    <div className="flex items-center gap-px">
      <MiniLoadingDot delay={0} />
      <MiniLoadingDot delay={0.1} />
      <MiniLoadingDot delay={0.2} />
    </div>
  );
}

function MiniLoadingDot({ delay }: { delay: number }) {
  return (
    <motion.div
      className="h-0.5 w-0.5 rounded-full bg-white"
      animate={{ opacity: [0.3, 1, 0.3] }}
      transition={{
        duration: 0.6,
        repeat: Infinity,
        delay,
        ease: "easeInOut",
      }}
    />
  );
}

export function SecuritySkeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "mx-auto flex max-w-20 items-center justify-center p-2",
        className,
      )}
    >
      <div className="flex items-center gap-0">
        {/* Left Avatar - Blurred */}
        <div className="relative z-10 shrink-0">
          <div className="size-7 overflow-hidden rounded-full ring-2 ring-white/50 dark:ring-neutral-800/50">
            <img
              width={48}
              height={48}
              src="https://assets.aceternity.com/avatars/1.webp"
              alt="User avatar"
              className="size-full object-cover blur-[2px]"
            />
          </div>
        </div>

        {/* Beam Section */}
        <div className="relative flex items-center">
          {/* Left Beams - 2 lines stacked */}
          <div className="flex w-6 flex-col gap-2 md:w-14">
            <SecurityBeam delay={0} />
            <SecurityBeam delay={0.4} />
            <SecurityBeam delay={0.8} />
          </div>

          {/* Lock Icon Container */}
          <div className="relative z-10 shrink-0">
            <div className="flex size-10 items-center justify-center rounded-xl bg-white shadow-sm ring-1 ring-black/5 dark:bg-neutral-900 dark:ring-white/10">
              <Lock className="size-4 text-neutral-600" />
            </div>
          </div>

          {/* Right Beams - 2 lines stacked */}
          <div className="flex w-6 flex-col gap-2 md:w-14">
            <SecurityBeam delay={0.8} />
          </div>
        </div>

        {/* Right Avatar - Unblurred */}
        <div className="relative z-10 shrink-0">
          <div className="size-6 overflow-hidden rounded-full ring-2 ring-white/50 dark:ring-neutral-800/50">
            <img
              width={48}
              height={48}
              src="https://assets.aceternity.com/avatars/2.webp"
              alt="User avatar"
              className="size-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function SecurityBeam({ delay = 0 }: { delay?: number }) {
  return (
    <div className="relative h-px w-full overflow-hidden">
      {/* Dotted line background */}
      <div className="absolute inset-0 border-t border-dotted border-neutral-300 dark:border-neutral-600" />
      {/* Animated dotted pulse with fade */}
      <motion.div
        className="absolute top-0 h-px w-10"
        style={{
          background:
            "linear-gradient(to right, transparent, var(--color-blue-500) 20%, var(--color-blue-500) 80%, transparent)",
          maskImage:
            "repeating-linear-gradient(to right, black 0px, black 2px, transparent 2px, transparent 5px)",
          WebkitMaskImage:
            "repeating-linear-gradient(to right, black 0px, black 2px, transparent 2px, transparent 5px)",
        }}
        initial={{ x: "-100%", opacity: 0 }}
        animate={{
          x: ["0%", "400%"],
          opacity: [0, 1, 1, 0],
        }}
        transition={{
          duration: 1.5,
          delay: delay,
          repeat: Infinity,
          repeatDelay: 1,
          ease: "linear",
        }}
      />
    </div>
  );
}

const POSITIONS = [
  { x: 15, y: 25, label: "North America" },
  { x: 75, y: 20, label: "Europe" },
  { x: 85, y: 60, label: "Asia Pacific" },
  { x: 25, y: 70, label: "South America" },
];

const IMAGES = [
  "https://assets.aceternity.com/avatars/shadcn.webp",
  "https://assets.aceternity.com/avatars/2.webp",
  "https://assets.aceternity.com/avatars/3.webp",
  "https://assets.aceternity.com/avatars/4.webp",
];

export const EdgeComputing = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % POSITIONS.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const activePosition = POSITIONS[activeIndex];

  return (
    <div className="relative h-40 w-full overflow-hidden">
      <DottedWorldMap />

      <motion.div
        className="absolute flex items-center justify-center"
        animate={{
          left: `${activePosition.x}%`,
          top: `${activePosition.y}%`,
        }}
        style={{
          transform: "translate(-50%, -50%)",
        }}
        transition={{
          type: "spring",
          stiffness: 200,
          damping: 25,
        }}
      >
        <motion.div
          className="absolute size-8 rounded-full bg-neutral-200 dark:bg-neutral-700"
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.5, 0.2, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div className="relative size-7 overflow-hidden rounded-full ring-2 ring-neutral-300 ring-offset-1 ring-offset-white dark:ring-offset-neutral-900">
          <img
            src={IMAGES[activeIndex]}
            alt={activePosition.label}
            width={50}
            height={50}
            className="h-full w-full object-cover"
          />
        </motion.div>
      </motion.div>
    </div>
  );
};

const MAP_WIDTH = 120;
const MAP_HEIGHT = 60;
const DOT_RADIUS = 0.22;

function DottedWorldMap() {
  const { points, xStep, yToRowIndex } = useMemo(() => {
    const { points } = createMap({
      width: MAP_WIDTH,
      height: MAP_HEIGHT,
      mapSamples: 6000,
    });

    const sorted = [...points].sort((a, b) => a.y - b.y || a.x - b.x);
    const rowMap = new Map<number, number>();
    let step = 0;
    let prevY = Number.NaN;
    let prevXInRow = Number.NaN;

    for (const p of sorted) {
      if (p.y !== prevY) {
        prevY = p.y;
        prevXInRow = Number.NaN;
        if (!rowMap.has(p.y)) rowMap.set(p.y, rowMap.size);
      }
      if (!Number.isNaN(prevXInRow)) {
        const delta = p.x - prevXInRow;
        if (delta > 0) step = step === 0 ? delta : Math.min(step, delta);
      }
      prevXInRow = p.x;
    }

    return { points, xStep: step || 1, yToRowIndex: rowMap };
  }, []);

  return (
    <svg
      viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
      className="h-full w-full text-neutral-300 dark:text-neutral-600"
      preserveAspectRatio="xMidYMid slice"
    >
      {points.map((point, index) => {
        const rowIndex = yToRowIndex.get(point.y) ?? 0;
        const offsetX = rowIndex % 2 === 1 ? xStep / 2 : 0;
        return (
          <circle
            cx={point.x + offsetX}
            cy={point.y}
            r={DOT_RADIUS}
            fill="currentColor"
            key={`${point.x}-${point.y}-${index}`}
          />
        );
      })}
    </svg>
  );
}

const complianceLogos = [
  {
    name: "GDPR",
    src: "https://assets.aceternity.com/logos/gdpr-logo.webp",
  },
  {
    name: "ISO",
    src: "https://assets.aceternity.com/logos/iso-logo.webp",
  },
  {
    name: "SOC2",
    src: "https://assets.aceternity.com/logos/soc2.webp",
  },
];

export const Compliance = () => {
  return (
    <div className="flex items-center justify-center">
      {complianceLogos.map((logo, index) => (
        <div
          key={logo.name}
          className="relative flex size-20 items-center justify-center overflow-hidden"
        >
          <img
            src={logo.src}
            alt={logo.name}
            width={100}
            height={100}
            className="object-contain dark:invert dark:filter"
          />
        </div>
      ))}
    </div>
  );
};

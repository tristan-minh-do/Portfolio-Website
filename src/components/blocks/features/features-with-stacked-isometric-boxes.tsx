"use client";

import React, { useEffect, useState } from "react";
import { cn } from "@/src/lib/utils";
import { motion } from "motion/react";

const features = [
  {
    id: 1,
    title: "AI Code Generation",
    description:
      "Generate production-ready code from natural language descriptions. Let AI handle the boilerplate while you focus on logic.",
    variant: "top" as const,
  },
  {
    id: 2,
    title: "Smart Refactoring",
    description:
      "Detect code smells and apply intelligent fixes with one click. Keep your codebase clean and maintainable effortlessly.",
    variant: "left" as const,
  },
  {
    id: 3,
    title: "Instant Deployment",
    description:
      "Deploy to production in seconds with zero configuration. From local development to live in a single command.",
    variant: "right" as const,
  },
  {
    id: 4,
    title: "Real-time Collaboration",
    description:
      "Work together with your team in real-time. See changes instantly and never worry about merge conflicts again.",
    variant: "left" as const,
  },
];

export default function FeaturesWithStackedIsometricBoxes() {
  const [activeId, setActiveId] = useState<number>(1);

  return (
    <section className="w-full bg-background pb-15 lg:pb-30">
      <div className="mx-auto w-full max-w-5xl px-4">
        <div className="mb-12 text-left">
          <h2 className="mb-4 text-3xl font-bold text-neutral-900 dark:text-neutral-100">
            Build faster with AI
          </h2>
          <p className="max-w-xl text-neutral-600 dark:text-neutral-400">
            Supercharge your development workflow with intelligent tools that
            understand your code.
          </p>
        </div>

        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
          {/* Left side - Feature cards */}
          <div className="flex flex-col gap-2">
            {features.map((feature) => (
              <FeatureCard
                key={feature.id}
                feature={feature}
                isActive={activeId === feature.id}
                onClick={() => setActiveId(feature.id)}
              />
            ))}
          </div>

          {/* Right side - Stacked Isometric Boxes */}
          <div className="flex items-center justify-center">
            <StackedIsometricBoxes activeId={activeId} />
          </div>
        </div>
      </div>
    </section>
  );
}

function FeatureCard({
  feature,
  isActive,
  onClick,
}: {
  feature: (typeof features)[0];
  isActive: boolean;
  onClick: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className={cn(
        "z-20 cursor-pointer rounded-2xl p-4",
        isActive
          ? "bg-white shadow-sm ring-1 shadow-black/5 ring-black/5 dark:bg-neutral-900 dark:shadow-white/5 dark:ring-white/10"
          : "hover:bg-white/50 dark:hover:bg-neutral-900/50",
      )}
    >
      <h3
        className={cn(
          "text-lg font-semibold transition-colors",
          isActive
            ? "text-neutral-900 dark:text-neutral-100"
            : "text-neutral-600 dark:text-neutral-400",
        )}
      >
        {feature.title}
      </h3>

      <motion.p
        initial={false}
        animate={{
          opacity: isActive ? 1 : 0,
          height: isActive ? "auto" : 0,
          marginTop: isActive ? 8 : 0,
        }}
        transition={{
          duration: 0.2,
          ease: "easeOut",
        }}
        className="overflow-hidden text-sm text-neutral-600 dark:text-neutral-400"
      >
        {feature.description}
      </motion.p>
    </div>
  );
}

function StackedIsometricBoxes({ activeId }: { activeId: number }) {
  return (
    <div className="relative flex w-full flex-col items-center">
      {features.map((feature, idx) => {
        const isActive = feature.id === activeId;

        return (
          <motion.div
            key={feature.id}
            initial={false}
            animate={{
              // scale: isActive ? 1.05 : 1,
              opacity: isActive ? 1 : 0.7,
            }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 30,
            }}
            className="flex h-[72px] items-center justify-center"
            style={{
              zIndex: isActive ? 10 : features.length - idx,
              marginTop: idx === 0 ? 0 : 10,
            }}
          >
            <IsometricBox variant={feature.variant} isActive={isActive} />
          </motion.div>
        );
      })}
    </div>
  );
}

export const IsometricBox = ({
  variant = "top",
  isActive,
}: {
  className?: string;
  variant: "top" | "left" | "right";
  isActive?: boolean;
}) => {
  const TRANSITION = {
    type: "spring" as const,
    stiffness: 300,
    damping: 30,
  };

  const YVariants = {
    animate: {
      translateY: -20,
    },
    initial: {
      translateY: 0,
    },
  };

  const XVariants = {
    animate: {
      translateX: 20,
    },
    initial: {
      translateX: 0,
    },
  };

  const NegativeXVariants = {
    animate: {
      translateX: -20,
    },
    initial: {
      translateX: 0,
    },
  };

  const NoOpVariants = {
    animate: {
      translateX: 0,
      translateY: 0,
    },
    initial: {
      translateX: 0,
      translateY: 0,
    },
  };

  const getVariants = (face: "top" | "left" | "right") => {
    if (face !== variant) return NoOpVariants;

    switch (face) {
      case "left": {
        return NegativeXVariants;
      }
      case "right": {
        return XVariants;
      }
      case "top": {
        return YVariants;
      }
      default: {
        return NoOpVariants;
      }
    }
  };

  const getStrokeColor = (face: "top" | "left" | "right") => {
    if (face !== variant) return "var(--default-stroke)";
    if (!isActive) return "var(--default-stroke)";

    switch (face) {
      case "left": {
        return "var(--color-blue-500)";
      }
      case "right": {
        return "var(--color-blue-500)";
      }
      case "top": {
        return "var(--color-blue-500)";
      }
    }
  };

  return (
    <motion.div
      className="[--default-stroke:var(--color-neutral-200)] dark:[--default-stroke:var(--color-neutral-800)]"
      animate={isActive ? "animate" : "initial"}
      initial="initial"
    >
      <motion.svg
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={cn("size-60 text-neutral-200 dark:text-neutral-800")}
      >
        {/* Top face with rounded corners */}
        <motion.path
          variants={getVariants("top")}
          transition={TRANSITION}
          d="M100 40 Q108 40 155 68 Q162 72 155 76 Q108 104 100 104 Q92 104 45 76 Q38 72 45 68 Q92 40 100 40 Z"
          className="fill-neutral-50 dark:fill-neutral-900"
          stroke={getStrokeColor("top")}
          strokeWidth="1.5"
        />

        {/* Inner rounded rectangle on top */}
        <motion.path
          variants={getVariants("top")}
          transition={TRANSITION}
          d="M100 52 Q105 52 132 68 Q138 72 132 76 Q105 92 100 92 Q95 92 68 76 Q62 72 68 68 Q95 52 100 52 Z"
          className="fill-white dark:fill-neutral-950"
          stroke={getStrokeColor("top")}
          strokeWidth="1"
        />

        {/* Left face */}
        <motion.path
          variants={getVariants("left")}
          transition={TRANSITION}
          d="M45 76 L100 104 L100 164 Q100 170 92 166 L45 140 Q38 136 38 128 L38 80 Q38 72 45 76 Z"
          className="fill-neutral-100 dark:fill-neutral-950"
          stroke={getStrokeColor("left")}
          strokeWidth="1.5"
        />

        {/* Right face */}
        <motion.path
          variants={getVariants("right")}
          transition={TRANSITION}
          d="M155 76 L100 104 L100 164 Q100 170 108 166 L155 140 Q162 136 162 128 L162 80 Q162 72 155 76 Z"
          className="fill-neutral-50 dark:fill-neutral-900"
          stroke={getStrokeColor("right")}
          strokeWidth="1.5"
        />

        {/* Vertical lines on left face */}
        <motion.path
          variants={getVariants("left")}
          transition={TRANSITION}
          d="M55 86 L55 145"
          stroke={getStrokeColor("left")}
          strokeWidth="1"
          strokeLinecap="round"
          strokeDasharray="3 3"
        />
        <motion.path
          variants={getVariants("left")}
          transition={TRANSITION}
          d="M70 95 L70 155"
          stroke={getStrokeColor("left")}
          strokeWidth="1"
          strokeLinecap="round"
          strokeDasharray="3 3"
        />
        <motion.path
          variants={getVariants("left")}
          transition={TRANSITION}
          d="M85 104 L85 162"
          stroke={getStrokeColor("left")}
          strokeWidth="1"
          strokeLinecap="round"
          strokeDasharray="3 3"
        />

        {/* Vertical lines on right face */}
        <motion.path
          variants={getVariants("right")}
          transition={TRANSITION}
          d="M145 86 L145 145"
          stroke={getStrokeColor("right")}
          strokeWidth="1"
          strokeLinecap="round"
          strokeDasharray="3 3"
        />
        <motion.path
          variants={getVariants("right")}
          transition={TRANSITION}
          d="M130 95 L130 155"
          stroke={getStrokeColor("right")}
          strokeWidth="1"
          strokeLinecap="round"
          strokeDasharray="3 3"
        />
        <motion.path
          variants={getVariants("right")}
          transition={TRANSITION}
          d="M115 104 L115 162"
          stroke={getStrokeColor("right")}
          strokeWidth="1"
          strokeLinecap="round"
          strokeDasharray="3 3"
        />
      </motion.svg>
    </motion.div>
  );
};

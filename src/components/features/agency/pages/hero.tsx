"use client";
import React from "react";

import { Container, Button } from "@/src/components/features/agency/ui";

import { cn } from "@/src/lib/utils";
import { motion, useReducedMotion, type Variants } from "motion/react";
import { Text } from "@/src/components/ui/animation/text-animation-blur-fade-in";
import { BorderBeam } from "@/src/components/ui/effects/border-beam";
import { BackgroundRippleEffect } from "@/src/components/ui/effects/background-ripple-effect";

import { GlobeLight } from "./hero/globe-light";
import { LightAbove } from "./hero/light-above";
import { Stars } from "./hero/stars";

const layersContainerVariants: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.25, delayChildren: 0.2 },
  },
};

const layerVariants: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.8, ease: "easeInOut" } },
};

const gridLayerVariants: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.8, ease: "easeInOut" } },
};

const lightAboveVariants: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 0.4, transition: { duration: 0.8, ease: "easeInOut" } },
};

export const Hero = () => {
  const reduce = useReducedMotion();

  return (
    <div className="h-[60vh] w-full p-2 md:h-screen">
      <div className="text-white relative m-0 h-full w-full overflow-hidden rounded-3xl bg-black">
        <motion.div
          className="absolute inset-0 h-full w-full"
          variants={layersContainerVariants}
          initial="hidden"
          animate="show"
        >
          <motion.div
            variants={gridLayerVariants}
            className="dark pointer-events-auto relative z-[1] h-1/2 w-full mask-[linear-gradient(to_bottom,transparent_0%,black_50%,transparent_100%)]"
          >
            {!reduce && (
              <BackgroundRippleEffect
                fillContainer
                cellSize={56}
                className="opacity-40"
              />
            )}
          </motion.div>
          <motion.div
            variants={layerVariants}
            className="pointer-events-none absolute -bottom-75 left-1/2 flex h-full w-full -translate-x-1/2 justify-center"
          >
            <div className="w-fit">
              <GlobeLight />
            </div>
          </motion.div>
          <motion.div
            variants={layerVariants}
            className="pointer-events-none absolute -bottom-10 left-1/2 z-0 flex h-full w-full -translate-x-1/2 justify-center"
          >
            <div className="w-fit">
              <Stars />
            </div>
          </motion.div>
          <motion.div
            variants={lightAboveVariants}
            className="pointer-events-none absolute bottom-0 left-1/2 z-5 flex h-full w-full -translate-x-1/2 justify-center"
          >
            <div className="w-fit">
              <LightAbove />
            </div>
          </motion.div>
        </motion.div>
        <Container className="pointer-events-none relative z-10 flex h-full flex-col justify-between">
          <div className="pt-16 md:pt-42 lg:pt-75">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, ease: "easeInOut" }}
              className="pointer-events-auto w-fit"
            >
              <BorderBeam className="">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2.5 rounded-full bg-white/10 py-1.5 pr-2.5 pl-3.5 text-[13px] text-white/75 ring-1 ring-white/15 backdrop-blur-sm transition-colors duration-150 hover:bg-white/15"
                >
                  <span>Designing and building products</span>
                  <span aria-hidden="true" className="h-3.5 w-px bg-white/20" />
                  <span className="inline-flex items-center gap-0.5 font-medium text-white">
                    End-to-end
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
            <div className="md:mt-2 flex flex-col items-start gap-6">
                <Text className="text-white text-balance -tracking-xl type-h2" duration={1} delay={0}>A multi-disciplinary designer that loves obsessing over development and delivery</Text>
              <div className="max-w-xl">
                <Text className="type-p text-neutral-300" duration={1} delay={.7}>
                Combining experience in user-focused industrial design and full-stack development while leveraging AI tools and systems
                to build products that solve real issues.
                </Text>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1, delay: 0.7, ease: "easeInOut" }}
                  className="pointer-events-auto"
                >
                </motion.div>
              </div>
            </div>
          </div>
          <div className="relative h-18 sm:h-48 md:h-72">
            <p
              aria-hidden
              className={cn(
                "pointer-events-none from-natural-white/10 -tracking-xl to-heading/0 bg-linear-to-r bg-clip-text text-transparent",
                "absolute -top-10 left-1/2 -translate-x-1/2 text-center text-[100px] font-semibold sm:text-[6rem] md:-top-6 md:mt-10 md:text-[160px] lg:-top-18 lg:text-[300px]",
              )}
            >
              Portfolio
            </p>
          </div>
        </Container>
      </div>
    </div>
  );
};

"use client";

import { Container } from "@/src/components/templates/agency/container";
import { Button } from "@/src/components/templates/agency/button";
import { cn } from "@/src/lib/utils";
import Link from "next/link";
import { motion, type Variants } from "motion/react";
import { GlobeLight } from "@/src/components/templates/agency/hero/globe-light";
import { LightAbove } from "@/src/components/templates/agency/hero/light-above";
import { Stars } from "@/src/components/templates/agency/hero/stars";
import { GradientGrid } from "@/src/components/templates/agency/hero/gradient-grid";
import { Text } from "@/src/components/ui/text-animation-blur-fade-in";
import { BorderBeam } from "@/src/components/blocks/hero/hero-with-generated-prompt";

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

// Grid stays dimmed, so it fades to 0.2 instead of full opacity.
const gridLayerVariants: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 0.2, transition: { duration: 0.8, ease: "easeInOut" } },
};

const lightAboveVariants: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 0.4, transition: { duration: 0.8, ease: "easeInOut" } },
};

export const Hero = () => {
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
            className="h-1/2 w-full mask-[linear-gradient(to_bottom,transparent_0%,black_50%,transparent_100%)]"
          >
            <GradientGrid />
          </motion.div>
          <motion.div
            variants={layerVariants}
            className="absolute -bottom-75 left-1/2 flex h-full w-full -translate-x-1/2 justify-center"
          >
            <div className="w-fit">
              <GlobeLight />
            </div>
          </motion.div>
          <motion.div
            variants={layerVariants}
            className="absolute -bottom-10 left-1/2 z-0 flex h-full w-full -translate-x-1/2 justify-center"
          >
            <div className="w-fit">
              <Stars />
            </div>
          </motion.div>
          <motion.div
            variants={lightAboveVariants}
            className="absolute bottom-0 left-1/2 z-5 flex h-full w-full -translate-x-1/2 justify-center"
          >
            <div className="w-fit">
              <LightAbove />
            </div>
          </motion.div>
        </motion.div>
        <Container className="relative z-10 flex h-full flex-col justify-between">
          <div className="pt-16 md:pt-42 lg:pt-75">
          <BorderBeam className="">
              <a
                href="#blog"
                className="inline-flex items-center gap-2.5 rounded-full bg-white/10 py-1.5 pr-2.5 pl-3.5 text-[13px] text-white/75 ring-1 ring-white/15 backdrop-blur-sm transition-colors duration-150 hover:bg-white/15"
              >
                <span>We raised a $20M Series A</span>
                <span aria-hidden="true" className="h-3.5 w-px bg-white/20" />
                <span className="inline-flex items-center gap-0.5 font-medium text-white">
                  Read blog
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
            <div className="md:mt-2 flex flex-col items-start gap-6 lg:flex-row lg:gap-10">
                <Text className="text-white -tracking-xl text-2xl font-normal text-balance md:text-4xl lg:text-5xl" duration={1} delay={0}>The best design and development agency in the world.</Text>
              <div className="lg:max-w-md">
                <Text className="text-sm font-normal text-balance text-neutral-300 sm:text-base lg:text-lg" duration={1} delay={.7}>
                  We design and build websites that drive results and help your
                  business grow. No Calls. No BS. Just Results.
                </Text>
                <Button containerClassName="mt-6 md:mt-8" />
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
              Aceternity
            </p>
          </div>
        </Container>
      </div>
    </div>
  );
};

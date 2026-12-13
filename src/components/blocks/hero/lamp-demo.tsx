"use client";
import React from "react";
import { motion } from "motion/react";
import { LampContainer } from "@/src/components/ui/lamp";
import { LayoutTextFlip } from "@/src/components/ui/layout-text-flip";

export default function LampDemo() {
  return (
    <LampContainer>
      <motion.h1
        initial={{ opacity: 0.5, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.3,
          duration: 0.8,
          ease: "easeInOut",
        }}
        className="mt-8 bg-gradient-to-br from-slate-300 to-slate-500 bg-clip-text py-4 text-center text-4xl font-medium tracking-tight text-transparent md:text-7xl"
      >
        Build lamps <br /> the right way
      </motion.h1>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.55,
          duration: 0.8,
          ease: "easeInOut",
        }}
        className="flex flex-wrap items-center justify-center gap-3 text-center text-slate-200"
      >
        <LayoutTextFlip
          text="Welcome to "
          words={["Aceternity UI", "Fight Club", "The Matrix", "The Jungle"]}
        />
      </motion.div>
    </LampContainer>
  );
}

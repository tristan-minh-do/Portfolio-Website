"use client";

import { motion } from "motion/react";
import React from "react";
import { AuroraBackground } from "@/src/components/ui/aurora-background";
import { PillButton } from "@/src/components/templates/ai-visibility/ui";

export default function AuroraBackgroundDemo() {
  return (
    <AuroraBackground>
      <motion.div
        initial={{ opacity: 0.0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.3,
          duration: 0.8,
          ease: "easeInOut",
        }}
        className="relative flex flex-col gap-3 items-center justify-center px-4"
      >
        <div className="text-3xl md:text-7xl font-bold dark:text-white text-center text-balance">
          Background lights are cool you know.
        </div>
        <div className="font-extralight text-base md:text-2xl dark:text-neutral-200 pb-4">
          And this, is chemical burn.
        </div>
        <PillButton >Debug now</PillButton>
      </motion.div>
    </AuroraBackground>
  );
}

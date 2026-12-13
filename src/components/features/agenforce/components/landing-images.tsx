"use client";

import { cn } from "@/src/lib/utils";
import Image from "next/image";
import React, { useRef } from "react";
import { motion, useInView } from "motion/react";

export const LandingImages = ({
  firstImageSrc = "https://assets.aceternity.com/screenshots/4.jpg",
  secondImageSrc = "https://assets.aceternity.com/screenshots/3.jpg",
  _showGradient = true,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const inView = useInView(stageRef, { once: true, amount: 0.15 });

  return (
    <div className="relative">
      {/* {showGradient && (
        <div className="absolute inset-x-0 h-full w-full mask-t-from-10% bg-background z-50"></div>
      )} */}
      <div
        ref={stageRef}
        className="relative min-h-72 sm:min-h-80 md:min-h-100 lg:min-h-140 w-full pt-20 perspective-distant translate-x-10 md:translate-x-28"
      >
        <motion.div
          initial={{
            opacity: 0,
            y: -100,
          }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{
            duration: 0.5,
            ease: "easeOut",
          }}
          className="perspective-[4000px] shadow-2xl"
        >
          <Image
            src={firstImageSrc}
            alt="Demo 1 for agenforce template"
            height={1080}
            width={1920}
            draggable={false}
            className={cn(
              "absolute inset-0 rounded-lg mask-r-from-20% mask-b-from-20% shadow-xl select-none pointer-events-none"
            )}
            style={{
              transform: "rotateY(20deg) rotateX(40deg) rotateZ(-20deg)",
            }}
          />
        </motion.div>

        <motion.div
          initial={{
            opacity: 0,
            y: -100,
          }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{
            duration: 0.5,
            ease: "easeOut",
            delay: 0.1,
          }}
          className="perspective-[4000px] translate-x-20 -translate-y-10 md:-translate-y-20 lg:-translate-y-40"
        >
          <Image
            src={secondImageSrc}
            alt="Demo 1 for agenforce template"
            height={1080}
            width={1920}
            draggable={false}
            className={cn(
              "absolute inset-0 -translate-x-10 rounded-lg mask-r-from-50% mask-b-from-50% shadow-xl select-none pointer-events-none"
            )}
            style={{
              transform: "rotateY(20deg) rotateX(40deg) rotateZ(-20deg)",
            }}
          />
        </motion.div>
      </div>
    </div>
  );
};

"use client";
import React from "react";
import { ContainerScroll } from "@/src/components/ui/container-scroll-animation";

export default function HeroScrollDemo() {
  return (
    <ContainerScroll
      titleComponent={
        <h2 className="bg-linear-180 from-[#8C8879] to-transparent bg-clip-text text-[clamp(2.5rem,10vw,8rem)] leading-none font-normal -tracking-xl whitespace-nowrap text-transparent opacity-25">
          Scroll Animations
        </h2>
      }
    >
      <img
        src="/ipad-interface.jpg"
        alt="Design tool interface"
        height={720}
        width={1400}
        className="mx-auto h-full rounded-2xl object-cover object-left-top"
        draggable={false}
      />
    </ContainerScroll>
  );
}

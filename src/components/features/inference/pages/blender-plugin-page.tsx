"use client";

import { Metering } from "@/src/components/features/inference/components";
import { NavBar } from "@/src/components/layout/navbar";

import { Hero } from "./hero";
import { Features } from "./features";
import { Developers } from "./developers";
import { Workflows } from "./workflows";
import { Pricing } from "./pricing";
import { Cta } from "./cta";
import { Footer } from "./footer";

export function BlenderPluginPage() {
  return (
    <div className="w-full bg-[#0a0a0a]">
      <NavBar />
      <Hero />
      <Features />
      <Developers />
      <Metering />
      <Workflows />
      <Pricing />
      <Cta />
      <Footer />
    </div>
  );
}

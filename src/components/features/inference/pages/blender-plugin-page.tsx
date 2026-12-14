"use client";

import { Metering } from "@/src/components/features/inference/components";
import { NavBar } from "@/src/components/layout/navbar";
import { RouteReady } from "@/src/components/ui/animation/page-loader";

import { Hero } from "./hero";
import { Features } from "./features";
import { Developers } from "./developers";
import { Workflows } from "./workflows";
import { Pricing } from "./pricing";
import { Cta } from "./cta";
import { Footer } from "./footer";

export function BlenderPluginPage() {
  return (
    <div className="w-full bg-background-dark [&_h1]:text-white [&_h2]:text-white">
      <NavBar />
      <main id="top">
        <Hero />
        <Features />
        <Developers />
        <Metering />
        <Workflows />
        <Pricing />
        <Cta />
      </main>
      <Footer />
      <RouteReady />
    </div>
  );
}

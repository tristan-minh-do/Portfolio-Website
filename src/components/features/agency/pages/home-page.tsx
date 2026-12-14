"use client";
import React from "react";

import { NavBar } from "@/src/components/layout/navbar";
import { Footer } from "@/src/components/layout/footer";
import { CTA } from "@/src/components/sections/cta";
import { Hero } from "./hero";
import { AboutSection } from "./about";
import { Projects } from "./projects";
import { BentoTwo } from "./bento-two";

export function HomePage() {
  return (
    <main id="top">
      <section className="flex max-w-screen overflow-x-hidden flex-col items-center justify-center">
        <NavBar />
        <Hero />
        <Projects />
        <CTA />
        <AboutSection />
        <BentoTwo />
      </section>
      <Footer />
    </main>
  );
}

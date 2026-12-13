"use client";

import { cn } from "@/src/lib/utils";

import { Inter } from "next/font/google";
import { parleyTheme as TOKENS } from "@/src/theme";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
import { Navbar } from "./navbar";
import { Hero } from "./hero";
import { Features } from "./features";
import { HowItWorks } from "./how-it-works";
import { Devices } from "./devices";
import { Team } from "./team";
import { Cta } from "./cta";
import { LogoWall } from "./logo-wall";
import { Footer } from "./footer";

export function MeetingNotesLandingPage() {
  return (
    <div
      className={cn(
        inter.variable,
        TOKENS,
        "w-full bg-(--m-paper) font-(family-name:--font-inter) text-(--m-ink) antialiased scheme-light selection:bg-(--m-accent)/15 dark:scheme-dark",
      )}
    >
      <Navbar />
      <main id="top" className="overflow-x-clip">
        <Hero />
        <Features />
        <HowItWorks />
        <Devices />
        <Team />
        <Cta />
        <LogoWall />
      </main>
      <Footer />
    </div>
  );
}

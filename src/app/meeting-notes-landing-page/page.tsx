/**
 * /meeting-notes-landing-page — Parley marketing page.
 */

import { Inter } from "next/font/google";

import { cn } from "@/src/lib/utils";

import { Navbar } from "@/src/components/templates/meeting-notes-landing-page/navbar";
import { Hero } from "@/src/components/templates/meeting-notes-landing-page/hero";
import { Features } from "@/src/components/templates/meeting-notes-landing-page/features";
import { HowItWorks } from "@/src/components/templates/meeting-notes-landing-page/how-it-works";
import { Devices } from "@/src/components/templates/meeting-notes-landing-page/devices";
import { Team } from "@/src/components/templates/meeting-notes-landing-page/team";
import { Cta } from "@/src/components/templates/meeting-notes-landing-page/cta";
import { LogoWall } from "@/src/components/templates/meeting-notes-landing-page/logo-wall";
import { Footer } from "@/src/components/templates/meeting-notes-landing-page/footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

const TOKENS = cn(
  "[--m-paper:#ffffff] [--m-panel:#f4f4f4] [--m-card:#ffffff] [--m-chip:#ebebeb] [--m-chip-hover:#e2e2e2]",
  "[--m-ink:#171717] [--m-muted:#646464] [--m-accent:#d9531f] [--m-glow:#f7e7de]",
  "[--m-line:oklch(0_0_0/0.08)] [--m-line-strong:oklch(0_0_0/0.16)]",
  "[--m-win:#ffffff] [--m-win-side:#fafafa] [--m-win-line:oklch(0_0_0/0.08)] [--m-footer:#111111]",
  "dark:[--m-paper:#0a0a0a] dark:[--m-panel:#171717] dark:[--m-card:#232323] dark:[--m-chip:#262626] dark:[--m-chip-hover:#303030]",
  "dark:[--m-ink:#ededed] dark:[--m-muted:#a1a1a1] dark:[--m-accent:#f0703d] dark:[--m-glow:#2b1d16]",
  "dark:[--m-line:oklch(1_0_0/0.08)] dark:[--m-line-strong:oklch(1_0_0/0.16)]",
  "dark:[--m-win:#161616] dark:[--m-win-side:#111111] dark:[--m-win-line:oklch(1_0_0/0.08)] dark:[--m-footer:#1a1a1a]",
);

export default function MeetingNotesLandingPage() {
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

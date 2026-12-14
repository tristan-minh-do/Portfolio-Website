"use client";
import React from "react";

import { cn } from "@/src/lib/utils";
import { citedTheme, citedTokens as TOKENS } from "@/src/theme";
import { Fonts } from "@/src/components/features/ai-visibility/ui";
import { NavBarAlt } from "@/src/components/layout/navbar";
import { Footer } from "@/src/components/layout/footer";
import { Container } from "@/src/components/features/agenforce/ui";
import { HeroSectionWithHub } from "@/src/components/sections/hero";
import StickyScrollRevealDemo from "@/src/components/ui/animation/sticky-scroll-reveal";
import {
  AnimatedBeamDemo,
  AnimatedBeamMultipleOutputDemo,
  AnimatedBeamDouble,
  AnimatedBeamSingle } from "@/src/components/ui/animation/animated-beam";
import CompareSliderDemo from "@/src/components/ui/data-display/compare-slider";
import { PricingWithSwitch } from "@/src/components/sections/forms";
import { RouteReady } from "@/src/components/ui/animation/page-loader";
import { Hero } from "./hero";
import { FeaturesTertiary } from "./features-tertiary";

/** Full-bleed on small screens; capped to Container width from md up. */
function SectionRule() {
  return (
    <div
      aria-hidden
      className="mx-auto h-px w-full bg-neutral-200 dark:bg-neutral-800 md:max-w-7xl"
    />
  );
}

function SectionHeader({
  id,
  kicker,
  title,
  description,
}: {
  id?: string;
  kicker: string;
  title: string;
  description?: string;
}) {
  return (
    <header className="mx-auto max-w-2xl text-center">
      <p className="type-subcaption">{kicker}</p>
      <h2 id={id} className="type-h2 mt-1 text-pretty">{title}</h2>
      {description ? (
        <p className="type-p mt-2 max-w-100 justify-self-center text-(--muted) text-pretty">{description}</p>
      ) : null}
    </header>
  );
}

function BeamCard({
  title,
  description,
  children,
  className,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <article
      className={cn(
        "flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950",
        className,
      )}
    >
      <div className="flex min-h-0 flex-1 items-center justify-center px-4 pt-4">
        {children}
      </div>
      <div className="px-6 pt-2 pb-8 text-center sm:px-8">
        <h3 className="type-h3">{title}</h3>
        <p className="card-p mx-auto mt-1 max-w-md text-pretty">{description}</p>
      </div>
    </article>
  );
}

export function VibeDataPage() {
  return (
    <div
      style={TOKENS}
      className={cn(citedTheme, "min-h-dvh w-full bg-background text-(--ink) antialiased scheme-light selection:bg-(--ink)/10 dark:scheme-dark")}
    >
      <Fonts />
      <NavBarAlt />
      <main id="top">
      <Hero />
      <HeroSectionWithHub />

      <SectionRule />
      <section
        id="workflow"
        aria-labelledby="vibe-workflow-heading"
        className="py-16 sm:py-24"
      >
        <Container>
          <SectionHeader
            id="vibe-workflow-heading"
            kicker="Workflow"
            title="How a note becomes a brief"
            description="Scroll the cards. Each step stays in view while the work moves from a raw capture to something a writer can open."
          />
          <div className="mx-auto mt-10 max-w-5xl md:mt-14">
            <StickyScrollRevealDemo />
          </div>
        </Container>
      </section>

      <SectionRule />
      <section
        id="research"
        aria-labelledby="vibe-research-heading"
        className="py-16 sm:py-24"
      >
        <Container>
          <SectionHeader
            id="vibe-research-heading"
            kicker="Research desk"
            title="Keep finished research in one place"
            description="Sources come in from the tools the team already uses. Folio files them once, then sends a brief back out."
          />
          <div className="mt-10 grid gap-6 md:mt-14 lg:grid-cols-2">
            <BeamCard
              className="lg:col-span-2"
              title="Every source on one desk"
              description="Drive, Docs, Notion, and chat land in the same stack, so a brief does not start with another round of interviews."
            >
              <AnimatedBeamDemo classNames="md:scale-[1.15]" />
            </BeamCard>
            <BeamCard
              title="File once, send many ways"
              description="A filed note can leave as a summary, a ticket, or a wiki draft without copying the same paragraph three times."
            >
              <AnimatedBeamMultipleOutputDemo className="h-[22rem] sm:h-[26rem]" />
            </BeamCard>
            <BeamCard
              title="Ask, then send it back"
              description="A person asks in plain words. The agent answers from the transcript, then hands the result to whoever owns the follow-up."
            >
              <div className="flex w-full flex-col items-center">
                <AnimatedBeamDouble />
                <AnimatedBeamSingle />
              </div>
            </BeamCard>
          </div>
        </Container>
      </section>

      <SectionRule />
      <section
        id="compare"
        aria-labelledby="vibe-compare-heading"
        className="py-16 sm:py-24"
      >
        <Container>
          <SectionHeader
            id="vibe-compare-heading"
            kicker="Before and after"
            title="Comparing before and after states"
            description="Drag the divider to see the same page with the research already filed, instead of a wall of notes."
          />
          <div className="mt-10 md:mt-14">
            <CompareSliderDemo />
          </div>
        </Container>
      </section>

      <SectionRule />
      <section id="guardrails" aria-labelledby="vibe-guardrails-heading">
        <Container className="pt-16 sm:pt-24">
          <SectionHeader
            id="vibe-guardrails-heading"
            kicker="Guardrails"
            title="Approvals that keep you safe"
            description="Agents can draft. People still decide what leaves the building."
          />
        </Container>
        <FeaturesTertiary />
      </section>

      <SectionRule />
      <section id="pricing">
        <PricingWithSwitch />
      </section>
      </main>
      <Footer />
      <RouteReady />
    </div>
  );
}

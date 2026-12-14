"use client";
import React from "react";
import { Container, Heading, Subheading, GradientDivider } from "@/src/components/features/agenforce/ui";
import { LandingImages } from "@/src/components/features/agenforce/components";
import { PillButton } from "@/src/components/ui/primitives/pill-button";

export const Hero = () => {
  return (
    <section className="pt-10 md:pt-20 lg:pt-32 relative overflow-hidden">
      <Container>
        <Heading
          as="h1"
          className="type-h2"
        >
          Agents that do the work <br /> Approvals that keep you safe.
        </Heading>

        <Subheading className="max-w-[46ch] py-8 text-base text-pretty text-(--muted) sm:text-[1.0625rem] sm:leading-7 md:text-[1.0625rem] dark:text-(--muted)">
          Deploy AI agents that plan, act through your tools, and report
          outcomes—without changing how your teams work.
        </Subheading>
        <div className="flex flex-wrap items-center gap-2.5">
          <PillButton href="#">Start your free trial</PillButton>
          <PillButton href="#" variant="outline">
            View role based demos
          </PillButton>
        </div>
        <LandingImages />
      </Container>
      <GradientDivider />
    </section>
  );
};

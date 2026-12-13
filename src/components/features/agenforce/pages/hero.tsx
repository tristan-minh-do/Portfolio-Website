"use client";
import React from "react";
import { Container, Heading, Subheading, Button, GradientDivider } from "@/src/components/features/agenforce/ui";
import Link from "next/link";
import { LandingImages } from "@/src/components/features/agenforce/components";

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
        <div className="flex items-center gap-6">
          <Button className="shadow-brand">Start your free trial</Button>
          <Button asChild variant="outline">
            <Link href="#">View role based demos</Link>
          </Button>
        </div>
        <LandingImages />
      </Container>
      <GradientDivider />
    </section>
  );
};

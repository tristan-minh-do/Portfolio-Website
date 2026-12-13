import React from "react";
import { Container } from "./container";
import { Heading } from "./heading";
import { Subheading } from "./subheading";
import { Button } from "./ui/button";
import Link from "next/link";
import { LandingImages } from "./landing-images";
import { GradientDivider } from "./gradient-divider";

export const Hero = () => {
  return (
    <section className="pt-10 md:pt-20 lg:pt-32 relative overflow-hidden">
      <Container>
        <Heading
          as="h1"
          className="text-2xl font-normal tracking-normal text-balance text-neutral-700 md:text-4xl lg:text-5xl dark:text-neutral-300"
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

"use client";

import React from "react";
import { IconArrowRight } from "@tabler/icons-react";

const features = [
  {
    src: "https://assets.aceternity.com/components/pricing-minimal.webp",
    alt: "Pricing section with three plans",
    title: "Pricing layouts",
    subtitle: "Ready to drop in",
    description: "Tiers, a highlighted plan, and a billing toggle without rebuilding the section.",
  },
  {
    src: "https://assets.aceternity.com/components/contact-section-with-shader.webp",
    alt: "Contact form on a desk",
    title: "Contact blocks",
    subtitle: "Capture the lead",
    description: "Fields, states, and a send action that already fit the rest of the page.",
  },
  {
    src: "https://assets.aceternity.com/components/feature-section-with-bento-skeletons.webp",
    alt: "Bento grid of product features",
    title: "Feature grids",
    subtitle: "Explain the product",
    description: "Bento tiles and short copy so visitors see what the product does at a glance.",
  },
  {
    src: "https://assets.aceternity.com/components/illustrations.webp",
    alt: "Product illustrations and interface art",
    title: "Product visuals",
    subtitle: "Finish the page",
    description: "Shots and illustrations with room for a caption, so the layout feels complete.",
  },
];

export default function CTAWithMasonryImages() {
  return (
    <section className="mx-auto my-20 grid w-full max-w-7xl grid-cols-1 items-start lg:items-center justify-items-center lg:justify-items-start text-center md:text-start gap-10 px-4 md:my-28 md:grid-cols-2 md:gap-16 md:px-20 min-w-full">
      <div className="max-w-xl justify-items-center lg:justify-items-start">
        <h2 className="text-3xl font-normal tracking-tight text-balance text-neutral-700 md:text-4xl dark:text-white">
          Launch faster with production-ready UI blocks.
        </h2>
        <p className="mt-3 md:mt-6 max-w-lg text-sm text-neutral-600 md:text-base dark:text-neutral-400">
          Ship polished landing pages in hours. Pick a block, customize it, and
          move from idea to launch without rebuilding layout primitives.
        </p>
        <button className="group mt-8 flex cursor-pointer items-center justify-self-center md:justify-self-start gap-2 rounded-lg bg-blue-600 px-4 py-2 font-medium text-white shadow-[0px_0px_10px_0px_rgba(255,255,255,0.2)_inset] ring ring-white/20 ring-offset-2 ring-offset-blue-700 transition-all duration-200 ring-inset hover:shadow-[0px_0px_20px_0px_rgba(255,255,255,0.35)_inset] hover:ring-white/40 active:scale-98 dark:bg-blue-500 dark:ring-offset-blue-600">
          <span>Get all CTA blocks</span>
          <IconArrowRight className="mt-0.5 h-4 w-4 text-white transition-transform duration-200 group-hover:translate-x-1" />
        </button>
      </div>

      <ul className="grid grid-cols-1 gap-12 lg:grid-cols-2 sm:gap-x-12 sm:gap-y-16 max-w-100 md:max-w-none">
        {features.map((feature) => (
          <li key={feature.title} className="flex flex-col h-75">
            <img
              src={feature.src}
              alt={feature.alt}
              width={500}
              height={500}
              className="min-h-50 max-h-50 rounded-2xl object-cover shadow-md lg:shadow-lg"
            />
            <h3 className="mt-2 text-2xl font-medium tracking-tight text-neutral-700 dark:text-white">
              {feature.title}
            </h3>
            <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
              {feature.subtitle}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
              {feature.description}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

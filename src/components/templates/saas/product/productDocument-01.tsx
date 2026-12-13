"use client";

import Image from "next/image";
import FeaturesWithStackedIsometricBoxes from "@/src/components/blocks/features/features-with-stacked-isometric-boxes";
import FeatureSectionWithVerticalGrids from "@/src/components/blocks/features/feature-section-with-vertical-grids";
import FeatureSectionWithCenteredSkeleton from "@/src/components/blocks/features/feature-section-with-centered-skeleton";
import FeaturesWithStickyScroll from "@/src/components/blocks/features/features-with-sticky-scroll";
import LogosWithBlurFlip from "@/src/components/blocks/demos/logos-with-blur-flip";
import { Features } from "@/src/components/templates/meeting-notes/features";
import { HowItWorks } from "@/src/components/templates/meeting-notes/how-it-works";
import { Team } from "@/src/components/templates/meeting-notes/team";
import { Cta } from "@/src/components/templates/meeting-notes/cta";
import {
  Card,
  CardContent,
  CardDescription,
  CardSkeletonBody,
  CardTitle,
  Header,
  SkeletonOne,
  SkeletonTwo,
} from "@/src/components/templates/saas/product/document-ui";

export function PulseDocument() {
  return (
    <>
      <section id="pulse-cover" data-toc-id="pulse-cover" aria-label="Cover" className="scroll-mt-28">
        <Header>
          <h2 className="mx-auto w-fit max-w-[18ch] text-center font-sans text-2xl font-medium tracking-tight text-balance text-neutral-700 sm:text-3xl md:text-4xl xl:text-5xl dark:text-neutral-300">
            Deployments made easy
          </h2>
        </Header>
        <p className="mx-auto mt-4 max-w-lg px-1 text-center text-sm leading-6 text-neutral-600 sm:text-[0.9375rem] dark:text-neutral-400">
          Deploy with ease, leave complexities to us.
        </p>
      </section>

      <div className="mx-auto mt-10 grid grid-cols-1 gap-4 @md:mt-14 @md:auto-rows-[22rem] @md:grid-cols-5 @xl:mt-16 @xl:auto-rows-[25rem]">
        <Card
          id="pulse-one-click-deploy"
          data-toc-id="pulse-one-click-deploy"
          aria-label="One click deploy"
          className="flex min-w-0 scroll-mt-28 flex-col justify-between @md:col-span-3"
        >
          <CardSkeletonBody>
            <SkeletonOne />
          </CardSkeletonBody>
          <CardContent className="h-40">
            <CardTitle>One click deploy</CardTitle>
            <CardDescription>Deploy your app in seconds, with our one click deploy feature.</CardDescription>
          </CardContent>
        </Card>

        <Card
          id="pulse-intuitive-workflow"
          data-toc-id="pulse-intuitive-workflow"
          aria-label="Intuitive workflow"
          className="flex min-w-0 scroll-mt-28 flex-col justify-between @md:col-span-2"
        >
          <CardContent className="h-40">
            <CardTitle>Intuitive workflow</CardTitle>
            <CardDescription>
              With our intuitive workflow, you can easily manage your app without complex steps.
            </CardDescription>
          </CardContent>
          <CardSkeletonBody>
            <div className="mt-2 ml-6 h-full w-full rounded-lg border border-neutral-200 bg-neutral-100 p-4 dark:border-neutral-700 dark:bg-neutral-800">
              <Image
                src="https://assets.aceternity.com/pro/dashboard.webp"
                alt="Dashboard"
                width={500}
                height={500}
                className="w-full rounded-lg object-cover"
              />
            </div>
          </CardSkeletonBody>
        </Card>

        <Card
          id="pulse-hosting"
          data-toc-id="pulse-hosting"
          aria-label="Hosting over the edge"
          className="flex min-w-0 scroll-mt-28 flex-col justify-between @md:col-span-2"
        >
          <CardContent className="h-40">
            <CardTitle>Hosting over the edge</CardTitle>
            <CardDescription>
              With our edge network, we host your website by going into each city by ourselves.
            </CardDescription>
          </CardContent>
          <CardSkeletonBody>
            <SkeletonTwo />
          </CardSkeletonBody>
        </Card>

        <Card
          id="pulse-running-out-of-copy"
          data-toc-id="pulse-running-out-of-copy"
          aria-label="Running out of copy"
          className="flex min-w-0 scroll-mt-28 flex-col justify-between @md:col-span-3"
        >
          <CardContent className="h-40">
            <CardTitle>Running out of copy</CardTitle>
            <CardDescription>
              You are running out of copy for your website, we can generate copy for you.
            </CardDescription>
          </CardContent>
          <CardSkeletonBody>
            <div className="mt-2 ml-6 h-full w-full rounded-lg border border-neutral-200 bg-neutral-100 p-4 dark:border-neutral-700 dark:bg-neutral-800">
              <Image
                src="https://assets.aceternity.com/pro/dashboard.webp"
                alt="Dashboard"
                width={500}
                height={500}
                className="w-full rounded-lg object-cover"
              />
            </div>
          </CardSkeletonBody>
        </Card>
      </div>

      <section
        id="pulse-context"
        data-toc-id="pulse-context"
        aria-label="Context"
        className="scroll-mt-28 mt-14 border-t border-neutral-200 sm:mt-16 md:mt-20 dark:border-neutral-800"
      >
        <div className="mx-auto max-w-2xl px-0 py-16 sm:px-1 md:py-24 lg:py-28">
          <p className="text-[11px] font-medium tracking-[0.16em] text-neutral-500 uppercase dark:text-neutral-400">
            Context
          </p>
          <h2 className="mt-4 text-3xl font-medium tracking-tight text-balance text-neutral-800 md:text-4xl dark:text-neutral-100">
            The deploy was a second job
          </h2>
          <div className="mt-8 space-y-6 text-[1.0625rem] leading-8 text-neutral-600 dark:text-neutral-300">
            <p>
              A push was supposed to finish the work. For the people we watched, it opened another task: pick a region, read a log, and fix a sentence on the page that still described the last version.
            </p>
            <p>
              This document follows that path. The sections around these notes are the surface. The notes are why the surface is cut down to four steps.
            </p>
            <p>
              The person shipping is usually alone, and they already know the three git lines. The product meets them there, and leaves the rest of the platform one question away.
            </p>
          </div>
        </div>
      </section>

      <section
        id="pulse-build-faster"
        data-toc-id="pulse-build-faster"
        aria-label="Build faster with AI"
        className="scroll-mt-28 min-w-0 border-t border-neutral-200 dark:border-neutral-800"
      >
        <FeaturesWithStackedIsometricBoxes />
      </section>

      <section
        id="pulse-meeting-notes"
        data-toc-id="pulse-meeting-notes"
        aria-label="Meeting notes"
        className="scroll-mt-28 min-w-0 border-t border-neutral-200 dark:border-neutral-800"
      >
        <Features />
      </section>

      <section
        id="pulse-how-it-works"
        data-toc-id="pulse-how-it-works"
        aria-label="How it works"
        className="scroll-mt-28 min-w-0 border-t border-neutral-200 dark:border-neutral-800"
      >
        <HowItWorks />
      </section>

      <section
        id="pulse-research"
        data-toc-id="pulse-research"
        aria-label="Research"
        className="scroll-mt-28 border-t border-neutral-200 dark:border-neutral-800"
      >
        <div className="mx-auto max-w-2xl px-0 py-16 sm:px-1 md:py-24 lg:py-28">
          <p className="text-[11px] font-medium tracking-[0.16em] text-neutral-500 uppercase dark:text-neutral-400">
            Research
          </p>
          <h2 className="mt-4 text-3xl font-medium tracking-tight text-balance text-neutral-800 md:text-4xl dark:text-neutral-100">
            Where people stopped
          </h2>
          <div className="mt-8 space-y-6 text-[1.0625rem] leading-8 text-neutral-600 dark:text-neutral-300">
            <p>
              Five people who had shipped something in the last month deployed a sample app while talking. The transcript was less useful than the places they went quiet.
            </p>
          </div>
          <ul className="mt-12 space-y-8">
            <li className="border-l border-neutral-200 pl-5 dark:border-neutral-700">
              <p className="text-[11px] font-medium tracking-[0.16em] text-neutral-500 uppercase dark:text-neutral-400">
                Region
              </p>
              <p className="mt-2 text-[1.0625rem] leading-8 text-neutral-700 dark:text-neutral-200">
                The picker came before anything was live. Nobody could say what a visitor would gain from the choice, so they took the first row and then worried they had guessed.
              </p>
            </li>
            <li className="border-l border-neutral-200 pl-5 dark:border-neutral-700">
              <p className="text-[11px] font-medium tracking-[0.16em] text-neutral-500 uppercase dark:text-neutral-400">
                Done
              </p>
              <p className="mt-2 text-[1.0625rem] leading-8 text-neutral-700 dark:text-neutral-200">
                The success line said the site was live, then offered four next steps. People asked which one meant they could close the tab.
              </p>
            </li>
            <li className="border-l border-neutral-200 pl-5 dark:border-neutral-700">
              <p className="text-[11px] font-medium tracking-[0.16em] text-neutral-500 uppercase dark:text-neutral-400">
                Copy
              </p>
              <p className="mt-2 text-[1.0625rem] leading-8 text-neutral-700 dark:text-neutral-200">
                Empty states explained the product in a paragraph. People skipped the paragraph and looked for a command they already knew.
              </p>
            </li>
          </ul>
        </div>
      </section>

      <section
        id="pulse-team"
        data-toc-id="pulse-team"
        aria-label="The team"
        className="scroll-mt-28 min-w-0 border-t border-neutral-200 dark:border-neutral-800"
      >
        <Team />
      </section>

      <section
        id="pulse-for-teams"
        data-toc-id="pulse-for-teams"
        aria-label="For teams"
        className="scroll-mt-28 min-w-0 border-t border-neutral-200 dark:border-neutral-800"
      >
        <Cta />
      </section>

      <section
        id="pulse-workflow"
        data-toc-id="pulse-workflow"
        aria-label="Workflow"
        className="scroll-mt-28 min-w-0 border-t border-neutral-200 dark:border-neutral-800"
      >
        <FeatureSectionWithVerticalGrids />
      </section>

      <section
        id="pulse-decisions"
        data-toc-id="pulse-decisions"
        aria-label="Decisions"
        className="scroll-mt-28 border-t border-neutral-200 dark:border-neutral-800"
      >
        <div className="mx-auto max-w-2xl px-0 py-16 sm:px-1 md:py-24 lg:py-28">
          <p className="text-[11px] font-medium tracking-[0.16em] text-neutral-500 uppercase dark:text-neutral-400">
            Decisions
          </p>
          <h2 className="mt-4 text-3xl font-medium tracking-tight text-balance text-neutral-800 md:text-4xl dark:text-neutral-100">
            What stayed in front
          </h2>
          <div className="mt-8 space-y-6 text-[1.0625rem] leading-8 text-neutral-600 dark:text-neutral-300">
            <p>
              The path on the cover is the decision: add, commit, push, live. Region and generated copy are still in the product. They wait until someone asks.
            </p>
            <p>
              The map stayed. People wanted to see that the site had left their laptop. It comes after the success line, once the deploy is already finished.
            </p>
            <p>
              The sections after this note are that surface. The workflow, the studio around it, and the proof that someone else already trusted the path.
            </p>
          </div>
        </div>
      </section>

      <section
        id="pulse-studio"
        data-toc-id="pulse-studio"
        aria-label="The studio"
        className="scroll-mt-28 min-w-0 border-t border-neutral-200 dark:border-neutral-800"
      >
        <FeatureSectionWithCenteredSkeleton />
      </section>

      <section
        id="pulse-trusted-by"
        data-toc-id="pulse-trusted-by"
        aria-label="Trusted by"
        className="scroll-mt-28 min-w-0 border-t border-neutral-200 dark:border-neutral-800"
      >
        <LogosWithBlurFlip />
      </section>

      <section
        id="pulse-image-generation"
        data-toc-id="pulse-image-generation"
        aria-label="Image generation"
        className="scroll-mt-28 min-w-0 border-t border-neutral-200 dark:border-neutral-800"
      >
        <FeaturesWithStickyScroll />
      </section>
    </>
  );
}

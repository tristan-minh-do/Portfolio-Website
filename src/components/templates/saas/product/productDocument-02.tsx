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

export function RollWellDocument() {
  return (
    <>
      <section id="rollWell-cover" data-toc-id="rollWell-cover" aria-label="Cover" className="scroll-mt-28">
        <Header>
          <h2 className="mx-auto w-fit max-w-[18ch] text-center font-sans text-2xl font-medium tracking-tight text-balance text-neutral-700 sm:text-3xl md:text-4xl xl:text-5xl dark:text-neutral-300">
            An interface people can scan
          </h2>
        </Header>
        <p className="mx-auto mt-4 max-w-lg px-1 text-center text-sm leading-6 text-neutral-600 sm:text-[0.9375rem] dark:text-neutral-400">
          A product surface with one job per screen, and type that stays quiet.
        </p>
      </section>

      <div className="mx-auto mt-10 grid grid-cols-1 gap-4 @md:mt-14 @md:auto-rows-[22rem] @md:grid-cols-5 @xl:mt-16 @xl:auto-rows-[25rem]">
        <Card
          id="rollWell-one-job"
          data-toc-id="rollWell-one-job"
          aria-label="One job per screen"
          className="flex min-w-0 scroll-mt-28 flex-col justify-between @md:col-span-3"
        >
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
          <CardContent className="h-40">
            <CardTitle>One job per screen</CardTitle>
            <CardDescription>Each view answers a single question before it offers the next action.</CardDescription>
          </CardContent>
        </Card>

        <Card
          id="rollWell-type"
          data-toc-id="rollWell-type"
          aria-label="Type with a job"
          className="flex min-w-0 scroll-mt-28 flex-col justify-between @md:col-span-2"
        >
          <CardContent className="h-40">
            <CardTitle>Type with a job</CardTitle>
            <CardDescription>Section titles stay regular. Smaller headings carry the emphasis.</CardDescription>
          </CardContent>
          <CardSkeletonBody>
            <SkeletonOne />
          </CardSkeletonBody>
        </Card>

        <Card
          id="rollWell-states"
          data-toc-id="rollWell-states"
          aria-label="States you can trust"
          className="flex min-w-0 scroll-mt-28 flex-col justify-between @md:col-span-2"
        >
          <CardContent className="h-40">
            <CardTitle>States you can trust</CardTitle>
            <CardDescription>Empty, loading, and done all use the same frame, so the page never jumps.</CardDescription>
          </CardContent>
          <CardSkeletonBody>
            <SkeletonTwo />
          </CardSkeletonBody>
        </Card>

        <Card
          id="rollWell-system"
          data-toc-id="rollWell-system"
          aria-label="A system, not a pile"
          className="flex min-w-0 scroll-mt-28 flex-col justify-between @md:col-span-3"
        >
          <CardContent className="h-40">
            <CardTitle>A system, not a pile</CardTitle>
            <CardDescription>
              Cards, type, and motion come from one set, so a new page does not invent a new look.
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
        id="rollWell-context"
        data-toc-id="rollWell-context"
        aria-label="Context"
        className="scroll-mt-28 mt-14 border-t border-neutral-200 sm:mt-16 md:mt-20 dark:border-neutral-800"
      >
        <div className="mx-auto max-w-2xl px-0 py-16 sm:px-1 md:py-24 lg:py-28">
          <p className="text-[11px] font-medium tracking-[0.16em] text-neutral-500 uppercase dark:text-neutral-400">
            Context
          </p>
          <h2 className="mt-4 text-3xl font-medium tracking-tight text-balance text-neutral-800 md:text-4xl dark:text-neutral-100">
            Too many screens for one question
          </h2>
          <div className="mt-8 space-y-6 text-[1.0625rem] leading-8 text-neutral-600 dark:text-neutral-300">
            <p>
              The product had a screen for every idea that had survived a meeting. Someone new could not tell which screen to read. Someone coming back could not tell what had changed since yesterday.
            </p>
            <p>
              We treated the interface as a document a person scans. Each view answers one question, then offers the next action.
            </p>
            <p>These notes sit between the screens so the reason for each one stays attached to the work.</p>
          </div>
        </div>
      </section>

      <section
        id="rollWell-build-faster"
        data-toc-id="rollWell-build-faster"
        aria-label="Build faster with AI"
        className="scroll-mt-28 min-w-0 border-t border-neutral-200 dark:border-neutral-800"
      >
        <FeaturesWithStackedIsometricBoxes />
      </section>

      <section
        id="rollWell-meeting-notes"
        data-toc-id="rollWell-meeting-notes"
        aria-label="Meeting notes"
        className="scroll-mt-28 min-w-0 border-t border-neutral-200 dark:border-neutral-800"
      >
        <Features />
      </section>

      <section
        id="rollWell-how-it-works"
        data-toc-id="rollWell-how-it-works"
        aria-label="How it works"
        className="scroll-mt-28 min-w-0 border-t border-neutral-200 dark:border-neutral-800"
      >
        <HowItWorks />
      </section>

      <section
        id="rollWell-research"
        data-toc-id="rollWell-research"
        aria-label="Research"
        className="scroll-mt-28 border-t border-neutral-200 dark:border-neutral-800"
      >
        <div className="mx-auto max-w-2xl px-0 py-16 sm:px-1 md:py-24 lg:py-28">
          <p className="text-[11px] font-medium tracking-[0.16em] text-neutral-500 uppercase dark:text-neutral-400">
            Research
          </p>
          <h2 className="mt-4 text-3xl font-medium tracking-tight text-balance text-neutral-800 md:text-4xl dark:text-neutral-100">
            How people actually scanned
          </h2>
          <div className="mt-8 space-y-6 text-[1.0625rem] leading-8 text-neutral-600 dark:text-neutral-300">
            <p>
              We printed six screens, shuffled them, and asked people to find one fact: a price, the owner of a task, or whether a deploy had finished. We watched the finger, not a timer.
            </p>
          </div>
          <ul className="mt-12 space-y-8">
            <li className="border-l border-neutral-200 pl-5 dark:border-neutral-700">
              <p className="text-[11px] font-medium tracking-[0.16em] text-neutral-500 uppercase dark:text-neutral-400">
                Order
              </p>
              <p className="mt-2 text-[1.0625rem] leading-8 text-neutral-700 dark:text-neutral-200">
                People started at the largest type, then the number, then the button. A paragraph under a heading was read when the heading had already failed to answer them.
              </p>
            </li>
            <li className="border-l border-neutral-200 pl-5 dark:border-neutral-700">
              <p className="text-[11px] font-medium tracking-[0.16em] text-neutral-500 uppercase dark:text-neutral-400">
                Change
              </p>
              <p className="mt-2 text-[1.0625rem] leading-8 text-neutral-700 dark:text-neutral-200">
                A badge that said “Updated” was passed over. A sentence that said what had changed was read aloud.
              </p>
            </li>
            <li className="border-l border-neutral-200 pl-5 dark:border-neutral-700">
              <p className="text-[11px] font-medium tracking-[0.16em] text-neutral-500 uppercase dark:text-neutral-400">
                States
              </p>
              <p className="mt-2 text-[1.0625rem] leading-8 text-neutral-700 dark:text-neutral-200">
                When loading replaced the page with a spinner, people thought they had navigated away. The same frame, with the content dimmed, kept them in place.
              </p>
            </li>
          </ul>
        </div>
      </section>

      <section
        id="rollWell-team"
        data-toc-id="rollWell-team"
        aria-label="The team"
        className="scroll-mt-28 min-w-0 border-t border-neutral-200 dark:border-neutral-800"
      >
        <Team />
      </section>

      <section
        id="rollWell-for-teams"
        data-toc-id="rollWell-for-teams"
        aria-label="For teams"
        className="scroll-mt-28 min-w-0 border-t border-neutral-200 dark:border-neutral-800"
      >
        <Cta />
      </section>

      <section
        id="rollWell-workflow"
        data-toc-id="rollWell-workflow"
        aria-label="Workflow"
        className="scroll-mt-28 min-w-0 border-t border-neutral-200 dark:border-neutral-800"
      >
        <FeatureSectionWithVerticalGrids />
      </section>

      <section
        id="rollWell-decisions"
        data-toc-id="rollWell-decisions"
        aria-label="Decisions"
        className="scroll-mt-28 border-t border-neutral-200 dark:border-neutral-800"
      >
        <div className="mx-auto max-w-2xl px-0 py-16 sm:px-1 md:py-24 lg:py-28">
          <p className="text-[11px] font-medium tracking-[0.16em] text-neutral-500 uppercase dark:text-neutral-400">
            Decisions
          </p>
          <h2 className="mt-4 text-3xl font-medium tracking-tight text-balance text-neutral-800 md:text-4xl dark:text-neutral-100">
            One job, then the next
          </h2>
          <div className="mt-8 space-y-6 text-[1.0625rem] leading-8 text-neutral-600 dark:text-neutral-300">
            <p>
              Section titles stay quiet. The smaller line under them carries the point, because that is the line people read.
            </p>
            <p>Empty, loading, and done share one frame. The page stays put, and the state is a change in the content.</p>
            <p>The screens after this note follow that rule. A new page is another section of the same document.</p>
          </div>
        </div>
      </section>

      <section
        id="rollWell-studio"
        data-toc-id="rollWell-studio"
        aria-label="The studio"
        className="scroll-mt-28 min-w-0 border-t border-neutral-200 dark:border-neutral-800"
      >
        <FeatureSectionWithCenteredSkeleton />
      </section>

      <section
        id="rollWell-trusted-by"
        data-toc-id="rollWell-trusted-by"
        aria-label="Trusted by"
        className="scroll-mt-28 min-w-0 border-t border-neutral-200 dark:border-neutral-800"
      >
        <LogosWithBlurFlip />
      </section>

      <section
        id="rollWell-image-generation"
        data-toc-id="rollWell-image-generation"
        aria-label="Image generation"
        className="scroll-mt-28 min-w-0 border-t border-neutral-200 dark:border-neutral-800"
      >
        <FeaturesWithStickyScroll />
      </section>
    </>
  );
}

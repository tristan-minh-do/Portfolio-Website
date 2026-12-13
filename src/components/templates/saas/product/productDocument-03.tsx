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

export function UrboristDocument() {
  return (
    <>
      <section id="urborist-cover" data-toc-id="urborist-cover" aria-label="Cover" className="scroll-mt-28">
        <Header>
          <h2 className="mx-auto w-fit max-w-[18ch] text-center font-sans text-2xl font-medium tracking-tight text-balance text-neutral-700 sm:text-3xl md:text-4xl xl:text-5xl dark:text-neutral-300">
            A site that explains the product
          </h2>
        </Header>
        <p className="mx-auto mt-4 max-w-lg px-1 text-center text-sm leading-6 text-neutral-600 sm:text-[0.9375rem] dark:text-neutral-400">
          From the first sentence to the last proof, the page is a document with a job.
        </p>
      </section>

      <div className="mx-auto mt-10 grid grid-cols-1 gap-4 @md:mt-14 @md:auto-rows-[22rem] @md:grid-cols-5 @xl:mt-16 @xl:auto-rows-[25rem]">
        <Card
          id="urborist-outcome"
          data-toc-id="urborist-outcome"
          aria-label="Open with the outcome"
          className="flex min-w-0 scroll-mt-28 flex-col justify-between @md:col-span-3"
        >
          <CardSkeletonBody>
            <SkeletonOne />
          </CardSkeletonBody>
          <CardContent className="h-40">
            <CardTitle>Open with the outcome</CardTitle>
            <CardDescription>
              The first screen says what the visitor can do, not what the company is called.
            </CardDescription>
          </CardContent>
        </Card>

        <Card
          id="urborist-proof"
          data-toc-id="urborist-proof"
          aria-label="Proof beside the claim"
          className="flex min-w-0 scroll-mt-28 flex-col justify-between @md:col-span-2"
        >
          <CardContent className="h-40">
            <CardTitle>Proof beside the claim</CardTitle>
            <CardDescription>
              A picture, a number, or a short quote sits next to the sentence it supports.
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
          id="urborist-path"
          data-toc-id="urborist-path"
          aria-label="One path through"
          className="flex min-w-0 scroll-mt-28 flex-col justify-between @md:col-span-2"
        >
          <CardContent className="h-40">
            <CardTitle>One path through</CardTitle>
            <CardDescription>Chapters follow the decision: understand, trust, then start.</CardDescription>
          </CardContent>
          <CardSkeletonBody>
            <SkeletonTwo />
          </CardSkeletonBody>
        </Card>

        <Card
          id="urborist-last-step"
          data-toc-id="urborist-last-step"
          aria-label="A last step that is obvious"
          className="flex min-w-0 scroll-mt-28 flex-col justify-between @md:col-span-3"
        >
          <CardContent className="h-40">
            <CardTitle>A last step that is obvious</CardTitle>
            <CardDescription>The close repeats the action from the top, with nothing new introduced.</CardDescription>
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
        id="urborist-context"
        data-toc-id="urborist-context"
        aria-label="Context"
        className="scroll-mt-28 mt-14 border-t border-neutral-200 sm:mt-16 md:mt-20 dark:border-neutral-800"
      >
        <div className="mx-auto max-w-2xl px-0 py-16 sm:px-1 md:py-24 lg:py-28">
          <p className="text-[11px] font-medium tracking-[0.16em] text-neutral-500 uppercase dark:text-neutral-400">
            Context
          </p>
          <h2 className="mt-4 text-3xl font-medium tracking-tight text-balance text-neutral-800 md:text-4xl dark:text-neutral-100">
            The page introduced the company
          </h2>
          <div className="mt-8 space-y-6 text-[1.0625rem] leading-8 text-neutral-600 dark:text-neutral-300">
            <p>
              The first version opened with a name and a sentence about the team. Visitors who already knew they needed the product scrolled, looking for what they could do.
            </p>
            <p>
              A launch site is a document with a job: help someone decide. The chapters follow that decision, in order.
            </p>
            <p>The notes hold the reading we did before the rebuild. The sections hold the page that came out of it.</p>
          </div>
        </div>
      </section>

      <section
        id="urborist-build-faster"
        data-toc-id="urborist-build-faster"
        aria-label="Build faster with AI"
        className="scroll-mt-28 min-w-0 border-t border-neutral-200 dark:border-neutral-800"
      >
        <FeaturesWithStackedIsometricBoxes />
      </section>

      <section
        id="urborist-meeting-notes"
        data-toc-id="urborist-meeting-notes"
        aria-label="Meeting notes"
        className="scroll-mt-28 min-w-0 border-t border-neutral-200 dark:border-neutral-800"
      >
        <Features />
      </section>

      <section
        id="urborist-how-it-works"
        data-toc-id="urborist-how-it-works"
        aria-label="How it works"
        className="scroll-mt-28 min-w-0 border-t border-neutral-200 dark:border-neutral-800"
      >
        <HowItWorks />
      </section>

      <section
        id="urborist-research"
        data-toc-id="urborist-research"
        aria-label="Research"
        className="scroll-mt-28 border-t border-neutral-200 dark:border-neutral-800"
      >
        <div className="mx-auto max-w-2xl px-0 py-16 sm:px-1 md:py-24 lg:py-28">
          <p className="text-[11px] font-medium tracking-[0.16em] text-neutral-500 uppercase dark:text-neutral-400">
            Research
          </p>
          <h2 className="mt-4 text-3xl font-medium tracking-tight text-balance text-neutral-800 md:text-4xl dark:text-neutral-100">
            Where the reading stopped
          </h2>
          <div className="mt-8 space-y-6 text-[1.0625rem] leading-8 text-neutral-600 dark:text-neutral-300">
            <p>
              Eight people read the draft on a laptop, from the first line until they clicked or left. We wrote down the last sentence each person could repeat.
            </p>
          </div>
          <ul className="mt-12 space-y-8">
            <li className="border-l border-neutral-200 pl-5 dark:border-neutral-700">
              <p className="text-[11px] font-medium tracking-[0.16em] text-neutral-500 uppercase dark:text-neutral-400">
                Opening
              </p>
              <p className="mt-2 text-[1.0625rem] leading-8 text-neutral-700 dark:text-neutral-200">
                People could repeat the company name. They could not repeat what the product did. The sentence they needed sat under a heading called Platform.
              </p>
            </li>
            <li className="border-l border-neutral-200 pl-5 dark:border-neutral-700">
              <p className="text-[11px] font-medium tracking-[0.16em] text-neutral-500 uppercase dark:text-neutral-400">
                Proof
              </p>
              <p className="mt-2 text-[1.0625rem] leading-8 text-neutral-700 dark:text-neutral-200">
                A logo row at the bottom was remembered as decoration. A number placed beside the claim it supported was repeated back.
              </p>
            </li>
            <li className="border-l border-neutral-200 pl-5 dark:border-neutral-700">
              <p className="text-[11px] font-medium tracking-[0.16em] text-neutral-500 uppercase dark:text-neutral-400">
                Close
              </p>
              <p className="mt-2 text-[1.0625rem] leading-8 text-neutral-700 dark:text-neutral-200">
                The final screen introduced a second product. Two people asked if they had scrolled into a different site.
              </p>
            </li>
          </ul>
        </div>
      </section>

      <section
        id="urborist-team"
        data-toc-id="urborist-team"
        aria-label="The team"
        className="scroll-mt-28 min-w-0 border-t border-neutral-200 dark:border-neutral-800"
      >
        <Team />
      </section>

      <section
        id="urborist-for-teams"
        data-toc-id="urborist-for-teams"
        aria-label="For teams"
        className="scroll-mt-28 min-w-0 border-t border-neutral-200 dark:border-neutral-800"
      >
        <Cta />
      </section>

      <section
        id="urborist-workflow"
        data-toc-id="urborist-workflow"
        aria-label="Workflow"
        className="scroll-mt-28 min-w-0 border-t border-neutral-200 dark:border-neutral-800"
      >
        <FeatureSectionWithVerticalGrids />
      </section>

      <section
        id="urborist-decisions"
        data-toc-id="urborist-decisions"
        aria-label="Decisions"
        className="scroll-mt-28 border-t border-neutral-200 dark:border-neutral-800"
      >
        <div className="mx-auto max-w-2xl px-0 py-16 sm:px-1 md:py-24 lg:py-28">
          <p className="text-[11px] font-medium tracking-[0.16em] text-neutral-500 uppercase dark:text-neutral-400">
            Decisions
          </p>
          <h2 className="mt-4 text-3xl font-medium tracking-tight text-balance text-neutral-800 md:text-4xl dark:text-neutral-100">
            One path through the page
          </h2>
          <div className="mt-8 space-y-6 text-[1.0625rem] leading-8 text-neutral-600 dark:text-neutral-300">
            <p>
              The first screen states the outcome. The name of the company waits until there is a reason to care who made it.
            </p>
            <p>
              Proof sits beside the sentence it supports: a picture, a number, or a short quote. The logo row still closes the document, after the argument is finished.
            </p>
            <p>The last section repeats the action from the top. The sections that follow are that page, in that order.</p>
          </div>
        </div>
      </section>

      <section
        id="urborist-studio"
        data-toc-id="urborist-studio"
        aria-label="The studio"
        className="scroll-mt-28 min-w-0 border-t border-neutral-200 dark:border-neutral-800"
      >
        <FeatureSectionWithCenteredSkeleton />
      </section>

      <section
        id="urborist-trusted-by"
        data-toc-id="urborist-trusted-by"
        aria-label="Trusted by"
        className="scroll-mt-28 min-w-0 border-t border-neutral-200 dark:border-neutral-800"
      >
        <LogosWithBlurFlip />
      </section>

      <section
        id="urborist-image-generation"
        data-toc-id="urborist-image-generation"
        aria-label="Image generation"
        className="scroll-mt-28 min-w-0 border-t border-neutral-200 dark:border-neutral-800"
      >
        <FeaturesWithStickyScroll />
      </section>
    </>
  );
}

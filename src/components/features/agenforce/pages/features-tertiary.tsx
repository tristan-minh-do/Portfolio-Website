"use client";
import React from "react";
import { Container } from "@/src/components/features/agenforce/ui";

import { SkeletonOne, SkeletonTwo, SkeletonThree, SkeletonFour } from "@/src/components/features/agenforce/components";
import { cn } from "@/src/lib/utils";

export const FeaturesTertiary = () => {
  return (
    <section className="relative overflow-hidden pt-8 md:pt-10">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 border-y border-neutral-200 dark:border-neutral-800  divide-neutral-200 dark:divide-neutral-800">
          <div className="md:border-r border-b border-neutral-200 dark:border-neutral-800">
            <CardContent>
              <h3 className="type-h3">
                Audit Trail
              </h3>
              <CardDescription>
                Tracks every agent action with full input-output visibility and
                timestamps.
              </CardDescription>
            </CardContent>
            <CardSkeleton>
              <SkeletonOne />
            </CardSkeleton>
          </div>
          <div className="border-b border-neutral-200 dark:border-neutral-800">
            <CardContent>
              <h3 className="type-h3">
                Role-Based Access
              </h3>
              <CardDescription>
                Controls who can launch, review, or manage agents based on
                roles.
              </CardDescription>
            </CardContent>
            <CardSkeleton className="mask-radial-from-20% ">
              <SkeletonTwo />
            </CardSkeleton>
          </div>
          <div className="md:border-r border-neutral-200 dark:border-neutral-800">
            <CardContent>
              <h3 className="type-h3">
                Approval Queue
              </h3>
              <CardDescription>
                Sends agent-generated content to human reviewers before it&apos;s
                published.
              </CardDescription>
            </CardContent>
            <CardSkeleton className="mask-radial-from-20%  mask-r-from-50%">
              <SkeletonThree />
            </CardSkeleton>
          </div>
          <div className=" dark:border-neutral-800">
            <CardContent>
              <h3 className="type-h3">
                Guardrail Engine
              </h3>
              <CardDescription>
                Applies brand, tone, and policy checks before output goes live.
              </CardDescription>
            </CardContent>
            <CardSkeleton className="">
              <SkeletonFour />
            </CardSkeleton>
          </div>
        </div>
      </Container>
    </section>
  );
};

export const CardContent = ({ children }: { children: React.ReactNode }) => {
  return <div className="p-4 md:p-8">{children}</div>;
};

export const CardDescription = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  return (
    <p className="type-caption mt-2 max-w-md">
      {children}
    </p>
  );
};

export const CardSkeleton = ({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "relative h-80 sm:h-60 flex flex-col md:h-80 overflow-hidden perspective-distant",
        className
      )}
    >
      {children}
    </div>
  );
};

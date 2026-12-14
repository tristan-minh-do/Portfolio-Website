"use client";

import { IconArrowLeft, IconArrowRight } from "@tabler/icons-react";
import { cn } from "@/src/lib/utils";

export const carouselNavButtonClassName =
  "relative z-40 flex size-11 items-center justify-center rounded-full bg-white text-neutral-800 shadow-sm transition hover:bg-neutral-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 disabled:cursor-not-allowed disabled:opacity-40 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-100 dark:hover:bg-neutral-800 dark:shadow-black";

export function CarouselNavButton({
  direction,
  label,
  onClick,
  disabled,
  className,
}: {
  direction: "prev" | "next";
  label: string;
  onClick: () => void;
  disabled?: boolean;
  className?: string;
}) {
  const Icon = direction === "prev" ? IconArrowLeft : IconArrowRight;
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className={cn(carouselNavButtonClassName, className)}
    >
      <Icon className="size-5" />
    </button>
  );
}

export function CarouselNav({
  onPrev,
  onNext,
  prevDisabled,
  nextDisabled,
  prevLabel = "Previous",
  nextLabel = "Next",
  className,
}: {
  onPrev: () => void;
  onNext: () => void;
  prevDisabled?: boolean;
  nextDisabled?: boolean;
  prevLabel?: string;
  nextLabel?: string;
  className?: string;
}) {
  return (
    <div className={cn("flex gap-2 overflow-visible p-1", className)}>
      <CarouselNavButton direction="prev" label={prevLabel} onClick={onPrev} disabled={prevDisabled} />
      <CarouselNavButton direction="next" label={nextLabel} onClick={onNext} disabled={nextDisabled} />
    </div>
  );
}

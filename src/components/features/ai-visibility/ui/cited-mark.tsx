import type { SVGProps } from "react";
import { cn } from "@/src/lib/utils";

/** An open "c" with a dot in its mouth: the brand, found and named. */
export function CitedMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden xmlns="http://www.w3.org/2000/svg" {...props}>
      <path
        d="M17.66 6.34A8 8 0 1 0 17.66 17.66"
        stroke="currentColor"
        strokeWidth={3.5}
        strokeLinecap="round"
      />
      <circle cx="19.75" cy="12" r="2.25" fill="currentColor" />
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    // The mark sits on the text's baseline, not the line box's middle: its
    // ring spans from the baseline to just over the ascenders of "t" and "d",
    // so the round shape overshoots a hair, as round letters do.
    <span
      className={cn(
        "inline-flex items-baseline gap-[5px] text-[1.0625rem] leading-none font-semibold tracking-[-0.03em] text-(--ink)",
        className,
      )}
    >
      <CitedMark className="size-[18px] shrink-0 translate-y-[3.2px]" />
      cited
    </span>
  );
}

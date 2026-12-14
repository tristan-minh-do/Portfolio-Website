"use client";
import React, { forwardRef } from "react";
import { cn } from "@/src/lib/utils";

const Circle = forwardRef<
  HTMLDivElement,
  { className?: string; children?: React.ReactNode }
>(({ className, children }, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        "z-10 flex size-12 items-center justify-center rounded-full border-2 border-neutral-200 bg-white p-3 text-black shadow-[0_0_20px_-12px_rgba(0,0,0,0.8)] dark:border-neutral-800 dark:bg-neutral-950 dark:text-white dark:shadow-[0_0_20px_-12px_rgba(255,255,255,0.35)]",
        className
      )}
    >
      {children}
    </div>
  )
})

Circle.displayName = "Circle"

export { Circle };

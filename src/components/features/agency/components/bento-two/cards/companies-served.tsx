"use client";
import { RoundedGridPattern, SlidingNumber } from "@/src/components/features/agency/ui";

import React, { useEffect, useState } from "react";

export const Metrics = () => {
  const [value, setValue] = useState(1);

  useEffect(() => {
    if (value === 10) return;

    const interval = setInterval(() => {
      setValue((prev) => prev + 1);
    }, 10);
    return () => clearInterval(interval);
  }, [value]);

  return (
    <div className="flex h-full flex-col justify-between gap-16 p-8">
      <div className="absolute inset-0">
        <RoundedGridPattern />
      </div>
      <div className="z-10 flex flex-col gap-3">
        <span className="-tracking-xl flex text-[6.25rem] leading-25 font-medium">
          <SlidingNumber value={value} />+
        </span>
        <span className="text-muted-foreground -tracking-xs text-lg leading-6.5 font-medium">
          Projects delivered
        </span>
      </div>
      <div className="z-10">
        <span className="type-p text-muted-foreground">
        My experience spans multidisciplinary projects, bringing together diverse perspectives to develop purposeful products and experiences.
        </span>
      </div>
    </div>
  );
};

"use client";

import Image from "next/image";
import React from "react";

export const Quotes = () => {
  return (
    <div className="relative flex h-full flex-col justify-end gap-6 p-8">
      <div className="z-10 text-lg leading-6.5 font-medium text-nowrap">
      Navigating AI
      </div>
      <div className="type-p z-10 text-muted-foreground text-pretty">
      The evolution of AI is as promising as it is intimidating.
      Success lies not simply in adopting it, but in understanding when, where, and how to apply it responsibly. < br/> <br/>
      As automation advances, creative, driven, and adaptable thinkers who can recognize its limitations, exercise critical judgment, and harness its collective intelligence are more valuable than ever.
      </div>
      <div className="flex items-center gap-2 z-10">
        <span className="type-p font-medium">
          - Tristan Do,
        </span>
        <span className="type-p text-muted ">
         Product Designer & Developer
        </span>
      </div>
    </div>
  );
};

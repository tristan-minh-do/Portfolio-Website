"use client";

import Image from "next/image";
import React from "react";

export const Quotes = () => {
  return (
    <div className="relative flex h-full flex-col justify-end gap-6 p-8">
      <div className="z-10">
        <Image
          src={"/logos/1.webp"}
          alt="Primer Logo"
          width={100}
          height={100}
          className="w-20 dark:invert"
        />
      </div>
      <div className="type-p z-10 text-muted-foreground">
        “Since adding the AI assistant to our store, our support load has
        dropped by nearly 60% Customers now get instant answers about
        supplements, dosages.”
      </div>
      <div className="flex items-center gap-2 z-10">
        <span className="type-p font-medium">
          — James Finley
        </span>
        <span className="type-p font-medium text-muted-foreground">
          Founder, Primer
        </span>
      </div>
    </div>
  );
};

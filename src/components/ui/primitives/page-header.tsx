"use client";

import type { ReactNode } from "react";

import { cn } from "@/src/lib/utils";

export const PageHeader = ({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) => {
  return (
    <h2
      className={cn(
        "type-deco absolute top-20 overflow-hidden opacity-25 md:top-30 lg:top-50",
        "-tracking-xl text-page-header font-bold md:text-page-header-md lg:text-page-header-lg",
        "bg-linear-180 from-[#8C8879] to-80% to-transparent bg-clip-text text-transparent",
        className,
      )}
    >
      {children}
    </h2>
  );
};

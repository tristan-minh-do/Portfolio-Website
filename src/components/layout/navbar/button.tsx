"use client";

import { cn } from "@/src/lib/utils";
import React from "react";

export const Button: React.FC<{
  children?: React.ReactNode;
  className?: string;
  variant?: "simple" | "outline" | "primary" | "alternative";
  as?: React.ElementType;
  background?: boolean;
  href?: string;
} & Omit<React.ComponentPropsWithoutRef<"button">, "className">> = ({
  children,
  className,
  variant = "primary",
  as: Tag = "button",
  background,
  ...props
}) => {
  const variantClass =
    variant === "simple"
      ? "type-button relative z-10 flex items-center justify-center rounded-full border border-transparent bg-transparent px-4 py-2 text-white mix-blend-difference transition duration-200 hover:bg-white/10"
      : variant === "outline"
      ? "type-button relative z-10 flex items-center justify-center rounded-full border border-black bg-white px-4 py-2 text-black transition duration-200 hover:bg-black/90 hover:text-white hover:shadow-xl"
      : variant === "primary"
      ? "type-button relative z-10 flex items-center justify-center rounded-full border border-transparent bg-neutral-900 px-4 py-2 text-white shadow-[0px_-1px_0px_0px_#FFFFFF40_inset,_0px_1px_0px_0px_#FFFFFF40_inset] transition duration-200 hover:bg-black/90"
      : variant === "alternative"
      ? cn(
          "type-button relative z-10 flex items-center justify-center rounded-full border border-transparent bg-transparent px-4 py-2 transition duration-200 hover:bg-white/10",
          background ? "text-black dark:text-white" : "text-dark",
        )
      : "";

  return (
    <Tag
      className={cn(
        "type-button relative z-10 flex items-center justify-center rounded-full px-4 py-2 transition duration-200",
        variantClass,
        className
      )}
      {...props}
    >
      {children ?? `Get Started`}
    </Tag>
  );
};

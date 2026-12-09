import { cn } from "@/src/lib/utils";
import React from "react";

export const Button: React.FC<{
  children?: React.ReactNode;
  className?: string;
  variant?: "simple" | "outline" | "primary" | "alternative";
  as?: React.ElementType;
  background?: boolean;
  [x: string]: any;
}> = ({
  children,
  className,
  variant = "primary",
  as: Tag = "button",
  background,
  ...props
}) => {
  const variantClass =
    variant === "simple"
      ? "relative z-10 bg-transparent hover:bg-white/10 border border-transparent text-white mix-blend-difference text-sm md:text-sm transition font-medium duration-200 rounded-full px-4 py-2 flex items-center justify-center"
      : variant === "outline"
      ? "bg-white relative z-10 hover:bg-black/90 hover:shadow-xl text-black border border-black hover:text-white text-sm md:text-sm transition font-medium duration-200 rounded-full px-4 py-2 flex items-center justify-center"
      : variant === "primary"
      ? "bg-neutral-900 relative z-10 hover:bg-black/90 border border-transparent text-white text-sm md:text-sm transition font-medium duration-200 rounded-full px-4 py-2 flex items-center justify-center shadow-[0px_-1px_0px_0px_#FFFFFF40_inset,_0px_1px_0px_0px_#FFFFFF40_inset]"
      : variant === "alternative"
      ? cn(
          "relative z-10 bg-transparent hover:bg-white/10 border border-transparent text-sm md:text-sm transition font-medium duration-200 rounded-full px-4 py-2 flex items-center justify-center",
          background ? "text-black dark:text-white" : "text-dark",
        )
      : "";

  return (
    <Tag
      className={cn(
        "relative z-10 text-sm md:text-sm transition font-medium duration-200 rounded-full px-4 py-2 flex items-center justify-center",
        variantClass,
        className
      )}
      {...props}
    >
      {children ?? `Get Started`}
    </Tag>
  );
};
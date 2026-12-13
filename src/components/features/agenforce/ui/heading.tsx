import * as React from "react";
import { cn } from "@/src/lib/utils";

export const Heading = ({
  children,
  className,
  as = "h2",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "h1" | "h2";
}) => {
  const Tag = as;

  return (
    <Tag
      className={cn(
        "type-h2",
        className
      )}
    >
      {children}
    </Tag>
  );
};

export const Subheading = ({
  children,
  className,
  as = "p",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "h1" | "h2" | "p";
}) => {
  const Tag = as;

  return (
    <Tag
      className={cn(
        "type-p max-w-xl",
        className
      )}
    >
      {children}
    </Tag>
  );
};

export const GradientDivider = () => {
  return (
    <div className="absolute inset-x-0 bottom-0 h-40 md:h-100 w-full mask-t-from-10% bg-background z-30"></div>
  );
};

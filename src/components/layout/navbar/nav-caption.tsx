import type { ComponentPropsWithoutRef, ElementType } from "react";

import { cn } from "@/src/lib/utils";

type NavCaptionProps<T extends ElementType = "p"> = {
  as?: T;
} & Omit<ComponentPropsWithoutRef<T>, "as">;

/**
 * Mobile/desktop nav secondary labels — same scale as `type-subcaption`
 * without the glitter animation or pill chrome.
 */
export function NavCaption<T extends ElementType = "p">({
  as,
  className,
  ...props
}: NavCaptionProps<T>) {
  const Tag = (as ?? "p") as ElementType;
  return <Tag className={cn("type-nav-caption", className)} {...props} />;
}

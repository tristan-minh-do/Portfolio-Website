import type { ComponentPropsWithoutRef, ElementType } from "react";

import { cn } from "@/src/lib/utils";

/**
 * Site type scale from /about/work. CSS in globals.css locks size/weight.
 * Use these classes — do not invent heading sizes per page.
 * `type-h1` is reserved for display heroes (blenderPlugin, webDev); use h2 elsewhere.
 */
export const type = {
  h1: "type-h2",
  h2: "type-h2",
  h3: "type-h3",
  h4: "type-h4",
  p: "type-p",
  cardP: "card-p",
  subtitle: "type-subtitle",
  caption: "type-caption",
  subcaption: "type-subcaption",
  navCaption: "type-nav-caption",
  button: "type-button",
  nav: "type-nav",
  subnav: "type-subnav",
} as const;

export const projectIndexType = {
  title: type.h1,
  titleColor: "",
  subtitle: type.subtitle,
  paragraph: type.p,
  paragraphColor: "",
} as const;

const headingSizes = {
  display: type.h1,
  page: type.h1,
  section: type.h2,
  subsection: type.h3,
} as const;

const textSizes = {
  body: type.p,
  large: type.p,
  small: type.caption,
} as const;

type HeadingProps<T extends ElementType> = {
  as?: T;
  size?: keyof typeof headingSizes;
} & Omit<ComponentPropsWithoutRef<T>, "as">;

export function Heading<T extends ElementType = "h2">({
  as,
  size = "section",
  className,
  ...props
}: HeadingProps<T>) {
  const Tag = (as ?? "h2") as ElementType;
  return <Tag className={cn(headingSizes[size], className)} {...props} />;
}

type TextProps<T extends ElementType> = {
  as?: T;
  size?: keyof typeof textSizes;
} & Omit<ComponentPropsWithoutRef<T>, "as">;

export function Text<T extends ElementType = "p">({
  as,
  size = "body",
  className,
  ...props
}: TextProps<T>) {
  const Tag = (as ?? "p") as ElementType;
  return <Tag className={cn(textSizes[size], className)} {...props} />;
}

export function Eyebrow({ className, ...props }: ComponentPropsWithoutRef<"p">) {
  return <p className={cn(type.subcaption, className)} {...props} />;
}

export function Label({ className, ...props }: ComponentPropsWithoutRef<"span">) {
  return <span className={cn(type.caption, className)} {...props} />;
}

import { parleyEaseOut as EASE_OUT, parleyTheme as TOKENS } from "@/src/theme";

export { EASE_OUT, TOKENS };

export const PRESS = { scale: 0.97 } as const;
export const PRESS_TRANSITION = { duration: 0.12, ease: EASE_OUT };

export const text = {
  display: "type-h1",
  h2: "type-h2",
  lede: "type-p max-w-[52ch]",
} as const;

export function logoSrc(slug: string, color?: string) {
  return `https://cdn.simpleicons.org/${slug}${color ? `/${color}` : ""}`;
}

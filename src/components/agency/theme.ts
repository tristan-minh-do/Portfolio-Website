/**
 * Agency color tokens. Put `dark` on `<html>` in `layout.tsx` to use the
 * dark set. Designed black sections stay `bg-black` / `text-white`; these
 * tokens are the page, cards, and text.
 *   background: page
 *   natural-white: raised cards
 *   natural-black: text and ink
 *   secondary: gray frames
 *   heading: titles
 *   muted: secondary text
 *   offwhite: soft fills
 */
export const THEME = [
  "[--background:#f7f7f7] [--foreground:#000000] [--natural-black:#000000] [--natural-white:#ffffff]",
  "[--muted:#8b8b8b] [--secondary:#f7f7f7] [--heading:#343434] [--charcoal:#1e1d19] [--offwhite:#f0efec]",
  "dark:[--background:#0a0a0a] dark:[--foreground:#ededed] dark:[--natural-black:#ededed] dark:[--natural-white:#1a1a1a]",
  "dark:[--muted:#9a9a9a] dark:[--secondary:#131313] dark:[--heading:#ededed] dark:[--charcoal:#0a0a0a] dark:[--offwhite:#161616]",
].join(" ");

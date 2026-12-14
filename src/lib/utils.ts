import { clsx, type ClassValue } from "clsx"
import { extendTailwindMerge } from "tailwind-merge"

// Register our custom font-size tokens (see app/globals.css) so tailwind-merge
// treats them as font sizes instead of misclassifying them as text colors and
// dropping them when combined with utilities like `text-transparent`.
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        "text-display",
        "text-page-title",
        "text-section-title",
        "text-subsection",
        "text-body",
        "text-body-lg",
        "text-small",
        "text-label",
        "text-page-header",
        "text-page-header-md",
        "text-page-header-lg",
        "type-h1",
        "type-h2",
        "type-h3",
        "type-h4",
        "type-p",
        "card-p",
        "type-subtitle",
        "type-caption",
        "type-subcaption",
        "type-nav-caption",
        "type-button",
        "type-nav",
        "type-subnav",
      ],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

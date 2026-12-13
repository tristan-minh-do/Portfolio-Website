import type { ComponentType } from "react";
import { cn } from "@/src/lib/utils";
import {
  ClaudeLogo,
  CodexLogo,
  GeminiLogo,
  GoogleLogo,
  OpenAILogo,
  PerplexityLogo,
  type LogoProps,
} from "./components/logos";
import type { Engine } from "./types";

export type { Engine };

/** Every tile is filled like an app icon, with a faint top light and inner edge. */
const TILE_DEPTH =
  "shadow-[inset_0_1px_0_rgb(255_255_255/0.22),inset_0_0_0_1px_rgb(0_0_0/0.06)] dark:shadow-[inset_0_1px_0_rgb(255_255_255/0.22),inset_0_0_0_1px_rgb(255_255_255/0.14)]";

/** App-icon style tile for each engine: the tile class and the glyph size inside it. */
export const ENGINES: Record<Engine, { name: string; Logo: ComponentType<LogoProps>; tile: string; glyph: string }> = {
  google: {
    name: "Google",
    Logo: GoogleLogo,
    tile: "bg-[linear-gradient(#f4f4f5,#e4e4e7)] shadow-[inset_0_1px_0_rgb(255_255_255/0.9),inset_0_0_0_1px_rgb(0_0_0/0.07)]",
    glyph: "size-[54%]",
  },
  chatgpt: { name: "ChatGPT", Logo: OpenAILogo, tile: cn("bg-[#111111] text-white", TILE_DEPTH), glyph: "size-[58%]" },
  claude: { name: "Claude", Logo: ClaudeLogo, tile: cn("bg-[#d97757] text-white", TILE_DEPTH), glyph: "size-[60%]" },
  codex: {
    name: "Codex",
    Logo: CodexLogo,
    tile: cn("bg-[linear-gradient(160deg,#b1a7ff,#7a9dff_50%,#3941ff)] text-white", TILE_DEPTH),
    glyph: "size-[62%]",
  },
  gemini: { name: "Gemini", Logo: GeminiLogo, tile: cn("bg-[#1b1c1f]", TILE_DEPTH), glyph: "size-[54%]" },
  perplexity: { name: "Perplexity", Logo: PerplexityLogo, tile: cn("bg-[#20808d]", TILE_DEPTH), glyph: "size-[58%]" },
};

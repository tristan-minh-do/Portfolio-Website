import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();

function write(rel, contents) {
  const abs = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  fs.writeFileSync(abs, contents);
  console.log("write", rel);
}

function sliceBetween(src, startToken, endToken) {
  const start = src.indexOf(startToken);
  const end = endToken ? src.indexOf(endToken, start) : src.length;
  if (start < 0) throw new Error(`missing ${startToken}`);
  return src.slice(start, end < 0 ? src.length : end);
}

// --- inference/ui.tsx -> ui/{data,section,button,kestrel-mark} + hooks ---
const infPath = path.join(ROOT, "src/components/features/inference/ui.tsx");
const inf = fs.readFileSync(infPath, "utf8");

write(
  "src/components/features/inference/ui/data.ts",
  `import { inferenceEase as EASE, inferenceFontMono as FONT_MONO, inferenceFontSans as FONT_SANS, inferenceMono as MONO, inferenceTokens as TOKENS } from "@/src/theme";

export { EASE, FONT_MONO, FONT_SANS, MONO, TOKENS };

export const LANDSCAPE_SRC =
  "https://assets.aceternity.com/components/beautiful-landscape.webp";

export const text = {
  h2: "text-4xl font-medium tracking-tight text-balance sm:text-5xl",
  lede: "text-base text-pretty text-(--paper)/65 sm:text-lg",
} as const;
`,
);

write(
  "src/components/features/inference/ui/section.tsx",
  `"use client";
import { IconAsterisk } from "@tabler/icons-react";
import type { ReactNode } from "react";
import { cn } from "@/src/lib/utils";
import { TOKENS } from "./data";

export function Section({
  id,
  labelledBy,
  className,
  children,
}: {
  id?: string;
  labelledBy?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      style={TOKENS}
      aria-labelledby={labelledBy}
      className={cn("scroll-mt-6 bg-(--ink) text-(--paper)", className)}
    >
      {children}
    </section>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="inline-flex items-center gap-2.5 text-sm font-medium text-(--brand)">
      <span className="grid size-6 place-items-center rounded-md bg-(--brand)/15">
        <IconAsterisk className="size-3.5" stroke={2} aria-hidden />
      </span>
      {children}
    </p>
  );
}

const FONTS_HREF =
  "https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;500;600&family=Inter:wght@400;500;600;700&display=swap";

export function Fonts() {
  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link rel="stylesheet" href={FONTS_HREF} precedence="default" />
    </>
  );
}
`,
);

write(
  "src/components/features/inference/ui/kestrel-mark.tsx",
  `import type { SVGProps } from "react";

export function KestrelMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden xmlns="http://www.w3.org/2000/svg" {...props}>
      <path
        d="M12 2.5 20.25 7.25v9.5L12 21.5l-8.25-4.75v-9.5Z"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinejoin="round"
      />
    </svg>
  );
}
`,
);

const hookBody = sliceBetween(inf, "export function useLiveSeries", "\nconst SURFACE =");
write(
  "src/components/features/inference/hooks/use-live-series.ts",
  `"use client";
import type { LivelinePoint } from "liveline";
import { useEffect, useState } from "react";

${hookBody.trim()}
`,
);

const buttonBody = sliceBetween(inf, "const SURFACE =", "");
write(
  "src/components/features/inference/ui/button.tsx",
  `"use client";
import { cva, type VariantProps } from "class-variance-authority";
import { useCallback, type ComponentProps, type Ref } from "react";
import { cn } from "@/src/lib/utils";

${buttonBody.trim()}
`,
);

write(
  "src/components/features/inference/ui/index.ts",
  `"use client";
export { EASE, FONT_MONO, FONT_SANS, MONO, TOKENS, LANDSCAPE_SRC, text } from "./data";
export { Section, Eyebrow, Fonts } from "./section";
export { KestrelMark } from "./kestrel-mark";
export { Button, buttonVariants, badgeVariants, surfaceCalm } from "./button";
export { useLiveSeries } from "../hooks/use-live-series";
`,
);

fs.unlinkSync(infPath);
console.log("delete features/inference/ui.tsx");

// --- BorderBeam extract ---
const heroPath = path.join(ROOT, "src/components/sections/hero/hero-with-generated-prompt.tsx");
let hero = fs.readFileSync(heroPath, "utf8");
const beamStart = hero.indexOf("const BEAM_RING_BG =");
const beamEnd = hero.indexOf("\nconst iconButtonClass =");
if (beamStart < 0 || beamEnd < 0) throw new Error("BorderBeam markers missing");
const beamBlock = hero.slice(beamStart, beamEnd).trim();
write(
  "src/components/ui/effects/border-beam.tsx",
  `"use client";
import { animate, motion, useMotionTemplate, useMotionValue, useReducedMotion, type MotionStyle } from "motion/react";
import { useEffect, type ReactNode } from "react";
import { cn } from "@/src/lib/utils";

${beamBlock}
`,
);
hero = hero.slice(0, beamStart) + `export { BorderBeam } from "@/src/components/ui/effects/border-beam";\n\n` + hero.slice(beamEnd + 1);
fs.writeFileSync(heroPath, hero);
console.log("stripped BorderBeam from hero-with-generated-prompt");

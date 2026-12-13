import { mkdirSync, readFileSync, unlinkSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const root = process.cwd();

function write(rel, contents) {
  const abs = join(root, rel);
  mkdirSync(dirname(abs), { recursive: true });
  writeFileSync(abs, contents);
  console.log("write", rel);
}

function del(rel) {
  unlinkSync(join(root, rel));
  console.log("delete", rel);
}

function replaceIn(rel, from, to) {
  const abs = join(root, rel);
  const src = readFileSync(abs, "utf8");
  if (!src.includes(from)) return false;
  writeFileSync(abs, src.split(from).join(to));
  return true;
}

// Trim logos.tsx: drop unused imports, export private logos, drop Engine/ENGINES/EngineTile.
{
  const rel = "src/components/features/ai-visibility/components/logos.tsx";
  let src = readFileSync(join(root, rel), "utf8");
  src = src.replace(
    `"use client";
import { IconLoader2 } from "@tabler/icons-react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, useId, type ComponentType, type SVGProps } from "react";
import { cn } from "@/src/lib/utils";
import { EASE_OUT } from "@/src/components/features/ai-visibility/ui";
`,
    `"use client";
import { useId, type SVGProps } from "react";
import { cn } from "@/src/lib/utils";
`,
  );
  src = src.replace("type LogoProps = SVGProps<SVGSVGElement>;", "export type LogoProps = SVGProps<SVGSVGElement>;");
  src = src.replace("\nexport type Engine = \"google\" | \"chatgpt\" | \"claude\" | \"codex\" | \"gemini\" | \"perplexity\";\n", "\n");
  src = src.replace("function PerplexityLogo", "export function PerplexityLogo");
  src = src.replace("function CodexLogo", "export function CodexLogo");
  const tile = src.indexOf("\n/** Every tile is filled");
  if (tile === -1) throw new Error("TILE_DEPTH block not found in logos.tsx");
  src = src.slice(0, tile).trimEnd() + "\n";
  writeFileSync(join(root, rel), src);
  console.log("trim", rel);
}

// Strip PillButton from ai-visibility/ui.tsx; re-export from primitives.
{
  const rel = "src/components/features/ai-visibility/ui.tsx";
  let src = readFileSync(join(root, rel), "utf8");
  src = src.replace(
    `"use client";
import { animate, motion, useMotionValue, useReducedMotion, type AnimationPlaybackControls } from "motion/react";
import { useRef, type ComponentProps, type CSSProperties, type ReactNode, type SVGProps } from "react";
import { cn } from "@/src/lib/utils";
import { citedEaseOut as EASE_OUT, citedFocus as FOCUS, citedFontsHref, citedFontSans as FONT_SANS, citedTheme as THEME, citedTokens as TOKENS } from "@/src/theme";
`,
    `"use client";
import type { SVGProps } from "react";
import { cn } from "@/src/lib/utils";
import { citedEaseOut as EASE_OUT, citedFocus as FOCUS, citedFontsHref, citedFontSans as FONT_SANS, citedTheme as THEME, citedTokens as TOKENS } from "@/src/theme";
`,
  );
  const start = src.indexOf("const PILL = {");
  const cited = src.indexOf("/** An open");
  if (start === -1 || cited === -1) throw new Error("PillButton block not found");
  src =
    src.slice(0, start) +
    `export { PillButton } from "@/src/components/ui/primitives/pill-button";\n\n` +
    src.slice(cited);
  writeFileSync(join(root, rel), src);
  console.log("strip PillButton", rel);
}

// cn package → local helper
for (const rel of [
  "src/components/ui/primitives/button.tsx",
  "src/components/ui/primitives/card.tsx",
  "src/components/ui/primitives/chart.tsx",
  "src/components/charts/pie-graph.tsx",
]) {
  const abs = join(root, rel);
  let src = readFileSync(abs, "utf8");
  src = src.replaceAll(`from "cn"`, `from "@/src/lib/utils"`);
  src = src.replaceAll(`from 'cn'`, `from "@/src/lib/utils"`);
  writeFileSync(abs, src);
  console.log("cn", rel);
}

// BorderBeam-only imports
{
  const { readdirSync, statSync } = await import("node:fs");
  const hits = [];
  function walk(dir) {
    for (const name of readdirSync(dir)) {
      const abs = join(dir, name);
      if (statSync(abs).isDirectory()) {
        if (name === "node_modules" || name === ".next") continue;
        walk(abs);
      } else if (/\.(tsx|ts)$/.test(name)) hits.push(abs);
    }
  }
  walk(join(root, "src"));
  const pillFrom = `from "@/src/components/features/ai-visibility/ui"`;
  const pillTo = `from "@/src/components/ui/primitives/pill-button"`;
  let beamCount = 0;
  let pillCount = 0;
  for (const abs of hits) {
    let src = readFileSync(abs, "utf8");
    let next = src;
    next = next.replace(
      /import \{ BorderBeam \} from "@\/src\/components\/sections\/hero";/g,
      `import { BorderBeam } from "@/src/components/ui/effects/border-beam";`,
    );
    if (next !== src) {
      beamCount++;
      src = next;
    }
    const onlyPill = /import \{ PillButton \} from "@\/src\/components\/features\/ai-visibility\/ui";/.test(src);
    if (onlyPill) {
      src = src.replaceAll(pillFrom, pillTo);
      pillCount++;
    }
    if (src !== readFileSync(abs, "utf8")) {
      writeFileSync(abs, src);
    }
  }
  console.log("retarget BorderBeam", beamCount, "PillButton-only", pillCount);
}

// Fold section barrels into folder index.ts (rewrite ./hero/x → ./x), then delete sibling .tsx
const barrels = [
  ["src/components/sections/hero.tsx", "src/components/sections/hero/index.ts", "./hero/"],
  ["src/components/sections/cta.tsx", "src/components/sections/cta/index.ts", "./cta/"],
  ["src/components/sections/forms.tsx", "src/components/sections/forms/index.ts", "./forms/"],
  ["src/components/sections/content.tsx", "src/components/sections/content/index.ts", "./content/"],
  ["src/components/sections/demos.tsx", "src/components/sections/demos/index.ts", "./demos/"],
  ["src/components/sections/features.tsx", "src/components/sections/features/index.ts", "./features/"],
];
for (const [from, to, prefix] of barrels) {
  let src = readFileSync(join(root, from), "utf8");
  src = src.split(`from "${prefix}`).join(`from "./`);
  write(to, src);
  del(from);
}

// Fold feature-vertical into features/index.ts
{
  const indexRel = "src/components/sections/features/index.ts";
  const abs = join(root, indexRel);
  let src = readFileSync(abs, "utf8");
  if (!src.includes(`from "./feature-vertical"`)) {
    src = src.trimEnd() + `\nexport * from "./feature-vertical";\n`;
    writeFileSync(abs, src);
    console.log("append feature-vertical to features/index.ts");
  }
  for (const rel of [
    "src/components/features/documents/components/product/productDocument-01.tsx",
    "src/components/features/documents/components/product/productDocument-02.tsx",
    "src/components/features/documents/components/product/productDocument-03.tsx",
  ]) {
    replaceIn(
      rel,
      `from "@/src/components/sections/feature-vertical"`,
      `from "@/src/components/sections/features"`,
    );
    console.log("retarget feature-vertical", rel);
  }
  del("src/components/sections/feature-vertical.tsx");
}

// Update ai-visibility kit barrel
{
  const rel = "src/components/features/ai-visibility/index.ts";
  let src = readFileSync(join(root, rel), "utf8");
  src = src.replace(`export * from "./components/faux";\nexport * from "./components/logos";\n`, `export * from "./components";\n`);
  writeFileSync(join(root, rel), src);
  console.log("update", rel);
}

del("src/components/features/ai-visibility/components/faux.tsx");

import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const header = `"use client";
import type { SVGProps } from "react";
`;

function extractSmart(src, name) {
  const re = new RegExp(`export const ${name}\\b`);
  const match = re.exec(src);
  if (!match) throw new Error(`missing ${name}`);
  const start = match.index;
  const arrow = src.slice(start).match(/^export const \w+ = \([^)]*\) => \(/);
  const brace = src.slice(start).match(/^export const \w+ = \([^)]*\) => \{/);
  let i;
  let depth = 0;
  let inStr = null;
  if (arrow) {
    i = start + arrow[0].length - 1; // at opening (
    for (; i < src.length; i++) {
      const ch = src[i];
      if (inStr) {
        if (ch === "\\") {
          i++;
          continue;
        }
        if (ch === inStr) inStr = null;
        continue;
      }
      if (ch === '"' || ch === "'" || ch === "`") {
        inStr = ch;
        continue;
      }
      if (ch === "(") depth++;
      else if (ch === ")") {
        depth--;
        if (depth === 0) {
          let end = i + 1;
          if (src[end] === ";") end++;
          return src.slice(start, end);
        }
      }
    }
  } else if (brace) {
    i = start + brace[0].length - 1; // at opening {
    for (; i < src.length; i++) {
      const ch = src[i];
      if (inStr) {
        if (ch === "\\") {
          i++;
          continue;
        }
        if (ch === inStr) inStr = null;
        continue;
      }
      if (ch === '"' || ch === "'" || ch === "`") {
        inStr = ch;
        continue;
      }
      if (ch === "{") depth++;
      else if (ch === "}") {
        depth--;
        if (depth === 0) {
          let end = i + 1;
          if (src[end] === ";") end++;
          return src.slice(start, end);
        }
      }
    }
  }
  throw new Error(`could not parse ${name}`);
}

const groups = {
  "media.tsx": ["MicIcon", "ThunderIcon", "FlashIcon"],
  "arrows.tsx": ["ChevronRightIcon", "ArrowRightLongerIcon", "RightArrow", "UpArrowIcon"],
  "social.tsx": ["CopyRightIcon", "XformerlyTwitter", "LinkedIn", "Instagram"],
  "objects.tsx": [
    "QuoteIcon",
    "DoorsOpenIcon",
    "DocsIcon",
    "HandsIcon",
    "DimondIcon",
    "ChipIcon",
    "NodeLines",
    "CubeIcon",
  ],
  "messaging.tsx": ["MessageIcon", "MessageSend", "HandShakeIocn", "CallIcon", "PaperClipIcon", "PlusIcon"],
  "status.tsx": ["GreenCheckIcon", "WarningIcon"],
};

const dir = join(root, "src/components/features/agency/icons/general");
for (const [file, names] of Object.entries(groups)) {
  const src = readFileSync(join(dir, file), "utf8");
  const bodies = names.map((name) => extractSmart(src, name).replaceAll("React.SVGProps<SVGSVGElement>", "SVGProps<SVGSVGElement>"));
  writeFileSync(join(dir, file), header + "\n" + bodies.join("\n\n") + "\n");
  console.log("cleaned", file, bodies.map((b) => b.split("\n").length));
}

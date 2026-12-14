import { readFileSync, writeFileSync, unlinkSync, renameSync, existsSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();

function write(rel, contents) {
  writeFileSync(join(root, rel), contents.replace(/^\uFEFF/, ""), "utf8");
}

function move(from, to) {
  const src = join(root, from);
  const dest = join(root, to);
  if (existsSync(dest)) unlinkSync(dest);
  renameSync(src, dest);
}

const objects = readFileSync(join(root, "src/components/features/agency/icons/general/objects.tsx"), "utf8");
const header = `"use client";\nimport type { SVGProps } from "react";\n\n`;

function extract(names) {
  const parts = [];
  for (const name of names) {
    const start = objects.indexOf(`export const ${name}`);
    if (start < 0) throw new Error(`missing ${name}`);
    let end = objects.length;
    const next = objects.indexOf("\nexport const ", start + 1);
    if (next >= 0) end = next + 1;
    parts.push(objects.slice(start, end).trim());
  }
  return header + parts.join("\n\n") + "\n";
}

write(
  "src/components/features/agency/icons/general/documents.tsx",
  extract(["QuoteIcon", "DoorsOpenIcon", "DocsIcon"]),
);
write(
  "src/components/features/agency/icons/general/people.tsx",
  extract(["HandsIcon"]),
);
write(
  "src/components/features/agency/icons/general/hardware.tsx",
  extract(["DimondIcon", "ChipIcon", "NodeLines", "CubeIcon"]),
);
unlinkSync(join(root, "src/components/features/agency/icons/general/objects.tsx"));

write(
  "src/components/features/agency/icons/general/index.ts",
  `"use client";
export { MicIcon, ThunderIcon, FlashIcon } from "./media";
export { ChevronRightIcon, ArrowRightLongerIcon, RightArrow, UpArrowIcon } from "./arrows";
export { CopyRightIcon, XformerlyTwitter, LinkedIn, Instagram } from "./social";
export { QuoteIcon, DoorsOpenIcon, DocsIcon } from "./documents";
export { HandsIcon } from "./people";
export { DimondIcon, ChipIcon, NodeLines, CubeIcon } from "./hardware";
export { MessageIcon, MessageSend, HandShakeIocn, CallIcon, PaperClipIcon, PlusIcon } from "./messaging";
export { GreenCheckIcon, WarningIcon } from "./status";
export { agencyTheme as THEME } from "@/src/theme";
`,
);

move(
  "src/components/features/agency/components/bento-two/cards/quotes.tsx",
  "src/components/features/agency/components/bento-two/cards/primer-quote.tsx",
);
move(
  "src/components/features/agency/components/bento-two/cards/metrics.tsx",
  "src/components/features/agency/components/bento-two/cards/companies-served.tsx",
);
move(
  "src/components/features/agency/components/bento-two/cards/grid-patten-depth.tsx",
  "src/components/features/agency/components/bento-two/cards/grid-pattern-depth.tsx",
);

write(
  "src/components/features/agency/components/index.ts",
  `"use client";
export { GridPattenDepth } from "./bento-two/cards/grid-pattern-depth";
export { CtaCard } from "./bento-two/cards/cta-card";
export { Metrics } from "./bento-two/cards/companies-served";
export { BrandsMarquee } from "./bento-two/cards/brands-marquee";
export { Quotes } from "./bento-two/cards/primer-quote";
export { BottomMarquee } from "./bento-two/cards/bottom-marquee";
`,
);

unlinkSync(join(root, "src/components/layout/navbar/bars.tsx"));

const mobile = readFileSync(join(root, "src/components/layout/navbar/mobile-navbar.tsx"), "utf8");
if (mobile.charCodeAt(0) === 0xfeff) {
  writeFileSync(join(root, "src/components/layout/navbar/mobile-navbar.tsx"), mobile.slice(1), "utf8");
}

console.log("splits and renames done");

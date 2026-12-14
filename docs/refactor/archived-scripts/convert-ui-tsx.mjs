import { existsSync, mkdirSync, readFileSync, unlinkSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const files = [
  "src/components/templates/meeting-notes-landing-page/ui.tsx",
  "src/components/ai-visibility-landing-page/ui.tsx",
  "src/components/meeting-notes-landing-page/ui.tsx",
  "src/components/inference/ui.tsx",
  "src/components/meeting-notes/ui.tsx",
  "src/components/ai-visibility/ui.tsx",
  "src/components/kits/documents/ui.tsx",
  "src/components/kits/meeting-notes/landing/ui.tsx",
  "src/components/templates/product/ui.tsx",
  "src/components/product/ui.tsx",
  "src/components/kits/notus/ui.tsx",
  "src/components/kits/agenforce/ui.tsx",
  "src/components/kits/meeting-notes/ui.tsx",
  "src/components/kits/inference/ui.tsx",
  "src/components/templates/inference/ui.tsx",
  "src/components/templates/meeting-notes/ui.tsx",
  "src/components/kits/agency/ui.tsx",
  "src/components/templates/meeting-notes/landing/ui.tsx",
  "src/components/templates/ai-visibility/ui.tsx",
  "src/components/kits/ai-visibility/ui.tsx",
  "src/components/kits/product/ui.tsx",
  "src/components/inference-landing-page/ui.tsx",
  "src/components/product-landing-page/ui.tsx",
];

let converted = 0;
for (const rel of files) {
  if (!existsSync(rel)) {
    console.log("missing", rel);
    continue;
  }
  const src = readFileSync(rel, "utf8");
  const dir = join(dirname(rel), "ui");
  const hasJsx = /(?:return\s*\(|<[\w]+[\s>])/.test(src) || src.includes("</") || /<[A-Z]/.test(src);
  const destName = hasJsx ? "index.tsx" : "index.ts";
  const dest = join(dir, destName);
  if (existsSync(dir) && existsSync(dest)) {
    console.log("already exists", dest);
    continue;
  }
  mkdirSync(dir, { recursive: true });
  writeFileSync(dest, src);
  unlinkSync(rel);
  converted += 1;
  console.log("converted", rel, "->", dest.replace(/\\/g, "/"));
}
console.log("converted", converted, "files");

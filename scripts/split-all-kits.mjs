import { spawnSync } from "node:child_process";
import path from "node:path";

const files = [
  ["src/components/kits/agency/pages.tsx", "pages"],
  ["src/components/kits/agency/components.tsx", "components"],
  ["src/components/kits/agency/ui.tsx", "ui"],
  ["src/components/kits/ai-visibility/pages.tsx", "pages"],
  ["src/components/kits/ai-visibility/components.tsx", "components"],
  ["src/components/kits/ai-visibility/ui.tsx", "ui"],
  ["src/components/kits/meeting-notes/pages.tsx", "pages"],
  ["src/components/kits/meeting-notes/components.tsx", "components"],
  ["src/components/kits/meeting-notes/ui.tsx", "ui"],
  ["src/components/kits/meeting-notes/landing/pages.tsx", "pages"],
  ["src/components/kits/meeting-notes/landing/components.tsx", "components"],
  ["src/components/kits/meeting-notes/landing/ui.tsx", "ui"],
  ["src/components/kits/notus/pages.tsx", "pages"],
  ["src/components/kits/notus/components.tsx", "components"],
  ["src/components/kits/notus/ui.tsx", "ui"],
  ["src/components/kits/product/pages.tsx", "pages"],
  ["src/components/kits/product/components.tsx", "components"],
  ["src/components/kits/product/ui.tsx", "ui"],
  ["src/components/kits/documents/pages.tsx", "pages"],
  ["src/components/kits/documents/components.tsx", "components"],
  ["src/components/kits/documents/ui.tsx", "ui"],
  ["src/components/kits/agenforce/pages.tsx", "pages"],
  ["src/components/kits/agenforce/components.tsx", "components"],
  ["src/components/kits/agenforce/ui.tsx", "ui"],
];

let failed = 0;
for (const [file, kind] of files) {
  const r = spawnSync(process.execPath, ["scripts/split-combined-tsx.mjs", file, "--kind", kind], {
    stdio: "inherit",
    cwd: process.cwd(),
  });
  if (r.status !== 0) {
    failed++;
    console.error("FAILED", file);
  }
}
if (failed) process.exit(1);

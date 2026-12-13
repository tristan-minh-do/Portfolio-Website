import { readFileSync, writeFileSync } from "node:fs";

const path = "src/components/ui/animation/animated-beam/icons.tsx";
let source = readFileSync(path, "utf8");
const start = source.indexOf("  googleDocs: () => (");
const end = source.indexOf("  zapier: () => (");
if (start < 0 || end < 0) throw new Error("markers missing");

const excerpt = source.slice(start, end);
const body = excerpt
  .replace("  googleDocs: () => (", "export function GoogleDocsIcon() {\n  return (")
  .replace(/\),\r?\n$/, "  );\n}\n");

writeFileSync(
  "src/components/ui/animation/animated-beam/google-docs.tsx",
  `"use client";\n${body}`,
);

source = source.replace(
  `"use client";\n`,
  `"use client";\nimport { GoogleDocsIcon } from "./google-docs";\n`,
);
const googleDocs = source.indexOf("  googleDocs: () => (");
const zapier = source.indexOf("  zapier: () => (");
source = source.slice(0, googleDocs) + "  googleDocs: GoogleDocsIcon,\n" + source.slice(zapier);
writeFileSync(path, source);
console.log("icons lines", source.split("\n").length);

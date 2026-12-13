import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SRC = path.join(ROOT, "src");
const EXT = [".tsx", ".ts", ".jsx", ".js", ".css", ".json"];

function walk(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    const st = fs.statSync(full);
    if (st.isDirectory()) walk(full, acc);
    else acc.push(full);
  }
  return acc;
}

function resolveImport(fromFile, spec) {
  if (spec.startsWith("@/")) spec = path.join(ROOT, spec.slice(2));
  else if (spec.startsWith("collections/"))
    spec = path.join(ROOT, ".source", spec.slice("collections/".length));
  else if (spec.startsWith(".")) spec = path.resolve(path.dirname(fromFile), spec);
  else return null;
  spec = path.normalize(spec);
  const candidates = [];
  if (path.extname(spec)) candidates.push(spec);
  for (const e of EXT) candidates.push(spec + e);
  for (const e of EXT) candidates.push(path.join(spec, "index" + e));
  for (const c of candidates) {
    if (fs.existsSync(c) && fs.statSync(c).isFile()) return path.normalize(c);
  }
  return null;
}

const IMPORT_RE =
  /(?:import\s+(?:type\s+)?(?:[^'"\n]+from\s+)?|export\s+(?:type\s+)?\*(?:\s+as\s+\w+)?\s+from\s+|export\s+(?:type\s+)?\{[^}]*\}\s+from\s+|require\s*\(\s*|import\s*\(\s*)['"]([^'"]+)['"]/g;

function extractSpecs(code) {
  return [...code.matchAll(IMPORT_RE)].map((m) => m[1]);
}

function usedSet() {
  const entries = walk(path.join(SRC, "app")).filter((f) =>
    /\.(tsx|ts|jsx|js|css)$/.test(f),
  );
  const used = new Set();
  const queue = [...entries];
  while (queue.length) {
    const file = path.normalize(queue.pop());
    if (used.has(file) || !fs.existsSync(file)) continue;
    used.add(file);
    const code = fs.readFileSync(file, "utf8");
    for (const spec of extractSpecs(code)) {
      const resolved = resolveImport(file, spec);
      if (resolved) queue.push(resolved);
    }
  }
  return used;
}

function rel(p) {
  return path.relative(ROOT, p).replaceAll("\\", "/");
}

function shouldKeepUnused(fileRel) {
  return (
    fileRel === "src/lib/db.ts" ||
    fileRel === "src/lib/source.ts" ||
    fileRel.startsWith("src/content/")
  );
}

function removeEmptyDirs(dir) {
  if (!fs.existsSync(dir)) return;
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    if (fs.statSync(full).isDirectory()) removeEmptyDirs(full);
  }
  if (fs.readdirSync(dir).length === 0 && dir !== SRC) {
    fs.rmdirSync(dir);
  }
}

function rewriteContents(file) {
  const orig = fs.readFileSync(file, "utf8");
  let next = orig;
  const replacements = [
    ["ai_saas-starter-landing-page", "saas"],
    ["ai-visibility-landing-page", "ai-visibility"],
    ["notus-agent-marketing-page", "notus"],
    ["agenforce-landing-page", "agenforce"],
    ["inference-landing-page", "inference"],
    ["meeting-notes-landing-page", "meeting-notes"],
    ["product-landing-page", "product"],
    ["agency-template", "agency"],
    ["components/_block", "components/blocks"],
    ["components/_charts", "components/charts"],
    [
      "@/src/block/text-animation-blur-fade-in-demo",
      "@/src/components/ui/text-animation-blur-fade-in",
    ],
    [
      "@/src/components/ui/features-section-demo-2",
      "@/src/components/blocks/features-section-demo-2",
    ],
    ["@/src/components/3d-marquee-demo", "@/src/components/blocks/3d-marquee-demo"],
    [
      "@/src/components/container-text-flip-demo",
      "@/src/components/blocks/container-text-flip-demo",
    ],
    ['from "../container-text-flip-demo"', 'from "@/src/components/blocks/container-text-flip-demo"'],
    ['from "../3d-marquee-demo"', 'from "./3d-marquee-demo"'],
    ["components//", "components/"],
  ];
  for (const [from, to] of replacements) next = next.split(from).join(to);
  if (next !== orig) fs.writeFileSync(file, next);
}

const used = usedSet();
const allSrc = walk(SRC).filter((f) =>
  /\.(tsx|ts|jsx|js|css|json|mdx|md)$/.test(f),
);
const toDelete = allSrc
  .map((f) => ({ abs: path.normalize(f), rel: rel(f) }))
  .filter(({ abs, rel: r }) => !used.has(abs) && !shouldKeepUnused(r));

for (const { abs, rel: r } of toDelete) {
  fs.unlinkSync(abs);
  console.log("deleted", r);
}

removeEmptyDirs(SRC);

const moves = [
  ["src/components/_block", "src/components/blocks"],
  ["src/components/_charts", "src/components/charts"],
  ["src/components/agency-template", "src/components/agency"],
  ["src/components/ai_saas-starter-landing-page", "src/components/saas"],
  ["src/components/ai-visibility-landing-page", "src/components/ai-visibility"],
  ["src/components/notus-agent-marketing-page", "src/components/notus"],
  ["src/components/agenforce-landing-page", "src/components/agenforce"],
  ["src/components/inference-landing-page", "src/components/inference"],
  ["src/components/meeting-notes-landing-page", "src/components/meeting-notes"],
  ["src/components/product-landing-page", "src/components/product"],
  [
    "src/block/text-animation-blur-fade-in-demo.tsx",
    "src/components/ui/text-animation-blur-fade-in.tsx",
  ],
  [
    "src/components/3d-marquee-demo.tsx",
    "src/components/blocks/3d-marquee-demo.tsx",
  ],
  [
    "src/components/container-text-flip-demo.tsx",
    "src/components/blocks/container-text-flip-demo.tsx",
  ],
  [
    "src/components/ui/features-section-demo-2.tsx",
    "src/components/blocks/features-section-demo-2.tsx",
  ],
];

for (const [from, to] of moves) {
  const fromAbs = path.join(ROOT, from);
  const toAbs = path.join(ROOT, to);
  if (!fs.existsSync(fromAbs)) {
    console.log("skip missing", from);
    continue;
  }
  fs.mkdirSync(path.dirname(toAbs), { recursive: true });
  fs.renameSync(fromAbs, toAbs);
  console.log("moved", from, "->", to);
}

removeEmptyDirs(SRC);

const rewriteFiles = walk(SRC).filter((f) =>
  /\.(tsx|ts|jsx|js|css|mjs)$/.test(f),
);
for (const f of rewriteFiles) rewriteContents(f);
console.log("rewrote imports in", rewriteFiles.length, "files");
console.log("deleted", toDelete.length, "unused files");

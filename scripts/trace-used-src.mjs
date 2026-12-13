import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SRC = path.join(ROOT, "src");
const CODE_EXT = [".tsx", ".ts", ".jsx", ".js", ".mjs", ".css", ".json", ".mdx", ".md"];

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

function rel(p) {
  return path.relative(ROOT, p).replaceAll("\\", "/");
}

function resolveImport(fromFile, spec) {
  let target;
  if (spec.startsWith("@/")) target = path.join(ROOT, spec.slice(2));
  else if (spec.startsWith("collections/"))
    target = path.join(ROOT, ".source", spec.slice("collections/".length));
  else if (spec.startsWith(".")) target = path.resolve(path.dirname(fromFile), spec);
  else return null;

  const candidates = [];
  if (path.extname(target)) candidates.push(target);
  for (const e of CODE_EXT) candidates.push(target + e);
  for (const e of CODE_EXT) candidates.push(path.join(target, "index" + e));

  for (const c of candidates) {
    if (fs.existsSync(c) && fs.statSync(c).isFile()) return path.normalize(c);
  }
  return null;
}

// Matches multiline `from "…"`, `import "…"`, `import("…")`, `require("…")`,
// CSS `@import "…"`, and `url("…")` without requiring the specifier on the same line.
const SPEC_RE =
  /(?:\bfrom\b|\bimport\b|\brequire\s*\(|@import|url)\s*(?:\(\s*)?['"]([^'"]+)['"]/g;

function extractSpecs(code) {
  const specs = [];
  for (const m of code.matchAll(SPEC_RE)) specs.push(m[1]);
  for (const m of code.matchAll(/['"](@\/src\/[^'"]+)['"]/g)) specs.push(m[1]);
  return specs;
}

function addIfExists(list, file) {
  const abs = path.normalize(path.join(ROOT, file));
  if (fs.existsSync(abs) && fs.statSync(abs).isFile()) list.push(abs);
}

const entries = [];
for (const file of walk(path.join(SRC, "app"))) {
  if (CODE_EXT.includes(path.extname(file))) entries.push(file);
}
for (const extra of [
  "mdx-components.tsx",
  "source.config.ts",
  "next.config.mjs",
  "src/lib/source.ts",
  "src/lib/db.ts",
]) {
  addIfExists(entries, extra);
}
for (const file of walk(path.join(SRC, "content"))) {
  if (CODE_EXT.includes(path.extname(file))) entries.push(file);
}

const used = new Set();
const missing = [];
const queue = [...entries];

while (queue.length) {
  const file = path.normalize(queue.pop());
  if (used.has(file) || !fs.existsSync(file)) continue;
  used.add(file);
  const ext = path.extname(file);
  if (!CODE_EXT.includes(ext)) continue;
  const code = fs.readFileSync(file, "utf8");
  for (const spec of extractSpecs(code)) {
    const resolved = resolveImport(file, spec);
    if (resolved) queue.push(resolved);
    else if (spec.startsWith(".") || spec.startsWith("@/")) {
      missing.push({ file: rel(file), spec });
    }
  }
}

const allSrc = walk(SRC).filter((f) => CODE_EXT.includes(path.extname(f)));
const unused = [];
for (const f of allSrc) {
  const norm = path.normalize(f);
  if (!used.has(norm)) unused.push(rel(f));
}
unused.sort();

const usedRel = [...used]
  .filter((f) => f.startsWith(SRC))
  .map(rel)
  .sort();

const byFolder = {};
for (const f of unused) {
  const key = f.split("/").slice(0, 3).join("/");
  byFolder[key] = (byFolder[key] || 0) + 1;
}

const report = [
  `USED_COUNT ${usedRel.length}`,
  `UNUSED_COUNT ${unused.length}`,
  `ENTRY_COUNT ${entries.length}`,
  `MISSING ${missing.length}`,
  ...missing.map((m) => `  ${m.file} -> ${m.spec}`),
  "UNUSED_BY_FOLDER",
  ...Object.entries(byFolder)
    .sort((a, b) => b[1] - a[1])
    .map(([k, v]) => `${v}\t${k}`),
  "",
  "---UNUSED---",
  ...unused,
  "",
  "---USED---",
  ...usedRel,
].join("\n");

fs.writeFileSync(path.join(ROOT, "scripts/unused-report.txt"), report);
console.log(`USED_COUNT ${usedRel.length}`);
console.log(`UNUSED_COUNT ${unused.length}`);
console.log(`MISSING ${missing.length}`);
console.log("UNUSED_BY_FOLDER");
for (const [k, v] of Object.entries(byFolder).sort((a, b) => b[1] - a[1])) {
  console.log(`${v}\t${k}`);
}
console.log("wrote scripts/unused-report.txt");

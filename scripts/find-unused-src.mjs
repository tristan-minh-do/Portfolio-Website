import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SRC = path.join(ROOT, "src");
const EXT = [".tsx", ".ts", ".jsx", ".js", ".css", ".json"];

function walk(dir, acc = []) {
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    const st = fs.statSync(full);
    if (st.isDirectory()) walk(full, acc);
    else acc.push(full);
  }
  return acc;
}

function resolveImport(fromFile, spec) {
  if (spec.startsWith("@/")) {
    spec = path.join(ROOT, spec.slice(2));
  } else if (spec.startsWith("collections/")) {
    spec = path.join(ROOT, ".source", spec.slice("collections/".length));
  } else if (spec.startsWith(".")) {
    spec = path.resolve(path.dirname(fromFile), spec);
  } else {
    return null; // package
  }
  spec = spec.replaceAll("\\", "/").replace(/\/+/g, "/");
  // Windows: keep native path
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
  const specs = [];
  for (const m of code.matchAll(IMPORT_RE)) specs.push(m[1]);
  return specs;
}

const entries = walk(path.join(SRC, "app")).filter((f) =>
  /\.(tsx|ts|jsx|js|css)$/.test(f),
);

const used = new Set();
const queue = [...entries];
const missing = [];

while (queue.length) {
  const file = path.normalize(queue.pop());
  if (used.has(file)) continue;
  if (!file.startsWith(SRC) && !file.includes(`${path.sep}.source${path.sep}`)) {
    continue;
  }
  used.add(file);
  if (!fs.existsSync(file)) continue;
  const code = fs.readFileSync(file, "utf8");
  for (const spec of extractSpecs(code)) {
    const resolved = resolveImport(file, spec);
    if (resolved) queue.push(resolved);
    else if (spec.startsWith(".") || spec.startsWith("@/")) {
      missing.push({ file: path.relative(ROOT, file), spec });
    }
  }
}

const allSrc = walk(SRC).filter((f) =>
  /\.(tsx|ts|jsx|js|css|json|mdx|md)$/.test(f),
);
const unused = allSrc
  .filter((f) => !used.has(path.normalize(f)))
  .map((f) => path.relative(ROOT, f).replaceAll("\\", "/"))
  .sort();

const usedRel = [...used]
  .filter((f) => f.startsWith(SRC))
  .map((f) => path.relative(ROOT, f).replaceAll("\\", "/"))
  .sort();

const byFolder = {};
for (const f of unused) {
  const parts = f.split("/");
  const key = parts.slice(0, 3).join("/");
  byFolder[key] = (byFolder[key] || 0) + 1;
}

console.log("USED_COUNT", usedRel.length);
console.log("UNUSED_COUNT", unused.length);
console.log("MISSING", JSON.stringify(missing, null, 2));
console.log("UNUSED_BY_FOLDER");
for (const [k, v] of Object.entries(byFolder).sort((a, b) => b[1] - a[1])) {
  console.log(`${v}\t${k}`);
}
console.log("\n---UNUSED---");
console.log(unused.join("\n"));
console.log("\n---USED---");
console.log(usedRel.join("\n"));

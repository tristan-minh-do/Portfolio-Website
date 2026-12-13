import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SRC = path.join(ROOT, "src");
const EXT = [".tsx", ".ts", ".jsx", ".js", ".css", ".json", ".mdx", ".md"];

function walk(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    if (fs.statSync(full).isDirectory()) walk(full, acc);
    else acc.push(full);
  }
  return acc;
}

function resolveImport(fromFile, spec) {
  let target;
  if (spec.startsWith("@/")) target = path.join(ROOT, spec.slice(2));
  else if (spec.startsWith(".")) target = path.resolve(path.dirname(fromFile), spec);
  else return { kind: "pkg" };
  const candidates = [];
  if (path.extname(target)) candidates.push(target);
  for (const e of EXT) candidates.push(target + e);
  for (const e of EXT) candidates.push(path.join(target, "index" + e));
  for (const c of candidates) {
    if (fs.existsSync(c) && fs.statSync(c).isFile()) return { kind: "ok", file: c };
  }
  return { kind: "missing", spec };
}

const SPEC_RE =
  /(?:\bfrom\b|\bimport\b|\brequire\s*\(|@import|url)\s*(?:\(\s*)?['"]([^'"]+)['"]/g;

const files = walk(SRC).filter((f) => /\.(tsx|ts|jsx|js|css|mdx)$/.test(f));
const missing = [];

for (const file of files) {
  const code = fs.readFileSync(file, "utf8");
  for (const m of code.matchAll(SPEC_RE)) {
    const spec = m[1];
    if (!(spec.startsWith(".") || spec.startsWith("@/"))) continue;
    const res = resolveImport(file, spec);
    if (res.kind === "missing") {
      missing.push({
        file: path.relative(ROOT, file).replaceAll("\\", "/"),
        spec,
      });
    }
  }
}

if (missing.length) {
  console.log("MISSING", missing.length);
  for (const row of missing) console.log(`${row.file} -> ${row.spec}`);
  process.exitCode = 1;
} else {
  console.log("ALL_IMPORTS_RESOLVE");
}

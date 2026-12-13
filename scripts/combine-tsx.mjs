/**
 * Concatenate TSX files into one, merging import lines.
 * Usage: node scripts/combine-tsx.mjs <out.tsx> <in1.tsx> <in2.tsx> ...
 */
import fs from "node:fs";
import path from "node:path";

const [, , outPath, ...inPaths] = process.argv;
if (!outPath || inPaths.length < 2) {
  console.error("usage: node scripts/combine-tsx.mjs <out.tsx> <in1.tsx> <in2.tsx> ...");
  process.exit(1);
}

function splitFile(code) {
  const lines = code.replace(/^\uFEFF/, "").split(/\r?\n/);
  let i = 0;
  while (i < lines.length && (lines[i].trim() === "" || lines[i].trim().startsWith("/**") || lines[i].trim().startsWith("*") || lines[i].trim().startsWith("*/") || lines[i].trim().startsWith("//"))) {
    // keep file-level comments with body unless they're only at the very top before imports
    break;
  }
  const importChunks = [];
  const body = [];
  let buf = [];
  let inImport = false;
  let seenBody = false;
  for (const line of lines) {
    const trimmed = line.trim();
    if (!seenBody && (trimmed === "" || trimmed === '"use client";' || trimmed === "'use client';" || trimmed === '"use client"' || trimmed === "'use client'")) {
      continue;
    }
    const startsImport =
      /^(import\s|export\s+\{[^}]*\}\s+from\s)/.test(trimmed) ||
      /^import\s*\{/.test(trimmed) ||
      /^import\s+type\s/.test(trimmed) ||
      /^import\s+\*/.test(trimmed) ||
      /^import\s+["']/.test(trimmed);
    if (!seenBody && (inImport || startsImport)) {
      buf.push(line);
      inImport = !/(from\s+['"][^'"]+['"]|import\s+['"][^'"]+['"])\s*;?\s*$/.test(trimmed) && !/^import\s+['"][^'"]+['"]\s*;?\s*$/.test(trimmed);
      if (!inImport) {
        importChunks.push(buf.join("\n"));
        buf = [];
      }
      continue;
    }
    if (inImport) {
      buf.push(line);
      if (/(from\s+['"][^'"]+['"])\s*;?\s*$/.test(trimmed)) {
        importChunks.push(buf.join("\n"));
        buf = [];
        inImport = false;
      }
      continue;
    }
    seenBody = true;
    body.push(line);
  }
  if (buf.length) importChunks.push(buf.join("\n"));
  return { importChunks, body: body.join("\n").replace(/^\n+/, "").replace(/\n+$/, "") };
}

const importMap = new Map();
const bodies = [];
let useClient = false;

for (const p of inPaths) {
  const abs = path.resolve(p);
  const code = fs.readFileSync(abs, "utf8");
  if (/^["']use client["'];?/m.test(code)) useClient = true;
  const { importChunks, body } = splitFile(code);
  for (const chunk of importChunks) {
    const from = chunk.match(/from\s+['"]([^'"]+)['"]/);
    const side = chunk.match(/^import\s+['"]([^'"]+)['"]/);
    const key = from ? `from:${from[1]}` : side ? `side:${side[1]}` : chunk;
    if (!importMap.has(key)) importMap.set(key, []);
    importMap.get(key).push(chunk);
  }
  const label = path.basename(p);
  const named = body
    .replace(/export\s+default\s+function\s+/g, "export function ")
    .replace(/export\s+default\s+class\s+/g, "export class ")
    .replace(/^export\s+default\s+([A-Za-z_$][\w$]*)\s*;?\s*$/gm, "export { $1 };");
  bodies.push(`/* --- ${label} --- */\n${named}`);
}

function mergeNamed(chunks) {
  const names = new Set();
  let typeOnly = true;
  let hasValue = false;
  for (const c of chunks) {
    const m = c.match(/import\s+(type\s+)?\{([\s\S]*)\}\s+from/);
    if (!m) return chunks[0];
    if (!m[1]) typeOnly = false;
    hasValue = true;
    for (const part of m[2].split(",")) {
      const n = part.trim().replace(/,$/, "");
      if (n) names.add(n.replace(/\s+/g, " "));
    }
  }
  if (!hasValue) return chunks[0];
  const spec = fromSpec(chunks[0]);
  const kw = typeOnly ? "import type " : "import ";
  return `${kw}{ ${[...names].join(", ")} } from "${spec}";`;
}

function fromSpec(chunk) {
  return chunk.match(/from\s+['"]([^'"]+)['"]/)[1];
}

function mergeDefaultPlusNamed(chunks) {
  let def = null;
  const names = new Set();
  for (const c of chunks) {
    const mixed = c.match(/import\s+(\w+)\s*,\s*\{([\s\S]*)\}\s+from\s+['"]([^'"]+)['"]/);
    const onlyDef = c.match(/import\s+(\w+)\s+from\s+['"]([^'"]+)['"]/);
    const onlyNamed = c.match(/import\s+(type\s+)?\{([\s\S]*)\}\s+from/);
    if (mixed) {
      def = mixed[1];
      for (const part of mixed[2].split(",")) {
        const n = part.trim();
        if (n) names.add(n.replace(/\s+/g, " "));
      }
    } else if (onlyNamed) {
      for (const part of onlyNamed[2].split(",")) {
        const n = part.trim();
        if (n) names.add(n.replace(/\s+/g, " "));
      }
    } else if (onlyDef) {
      def = onlyDef[1];
    } else {
      return chunks[0];
    }
  }
  const spec = fromSpec(chunks[0]);
  if (def && names.size) return `import ${def}, { ${[...names].join(", ")} } from "${spec}";`;
  if (def) return `import ${def} from "${spec}";`;
  return `import { ${[...names].join(", ")} } from "${spec}";`;
}

const importLines = [];
for (const [, chunks] of importMap) {
  if (chunks.length === 1) {
    importLines.push(chunks[0].trim().replace(/;?\s*$/, ";"));
    continue;
  }
  const merged = mergeDefaultPlusNamed(chunks);
  importLines.push(merged.trim().replace(/;?\s*$/, ";"));
}

const header = [
  useClient ? '"use client";' : "",
  ...importLines,
  "",
]
  .filter((l, i, arr) => !(l === "" && arr[i - 1] === ""))
  .join("\n");

const out = `${header}\n${bodies.join("\n\n")}\n`;
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, out);
console.log(`wrote ${outPath} (${out.split(/\n/).length} lines) from ${inPaths.length} files`);

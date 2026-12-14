import { readFileSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join } from "node:path";

const root = process.cwd();
const eslintBin = join(root, "node_modules/eslint/bin/eslint.js");
let raw;
try {
  raw = execFileSync(process.execPath, [eslintBin, "src", "-f", "json"], {
    cwd: root,
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
    stdio: ["ignore", "pipe", "pipe"],
  });
} catch (error) {
  raw = error.stdout;
  if (!raw) throw error;
}

const reports = JSON.parse(raw);

function localName(spec) {
  const s = spec.replace(/^type\s+/, "").trim();
  const aliased = s.match(/^([A-Za-z_$][\w$]*)\s+as\s+([A-Za-z_$][\w$]*)$/);
  if (aliased) return aliased[2];
  const ident = s.match(/^([A-Za-z_$][\w$]*)$/);
  return ident ? ident[1] : null;
}

function splitSpecifiers(inner) {
  return inner
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);
}

function findImportRange(lines, lineIndex) {
  let start = lineIndex;
  while (start >= 0 && !/^\s*import\b/.test(lines[start])) {
    if (/;\s*$/.test(lines[start]) && start < lineIndex) return null;
    start -= 1;
    if (lineIndex - start > 40) return null;
  }
  if (start < 0 || !/^\s*import\b/.test(lines[start])) return null;
  let end = start;
  while (end < lines.length) {
    if (
      /from\s+["'][^"']+["']\s*;?\s*$/.test(lines[end]) ||
      /^\s*import\s+["'][^"']+["']\s*;?\s*$/.test(lines[end])
    ) {
      break;
    }
    end += 1;
    if (end - start > 40) return null;
  }
  if (end >= lines.length) return null;
  return { start, end };
}

function rewriteImport(text, unusedNames) {
  const fromMatch = text.match(/\sfrom\s+["'][^"']+["']\s*;?\s*$/);
  if (!fromMatch) return text;
  const tail = fromMatch[0];
  const head = text.slice(0, text.length - tail.length).trim();
  const names = new Set(unusedNames);

  const ns = head.match(/^import\s+(?:type\s+)?\*\s+as\s+([A-Za-z_$][\w$]*)$/);
  if (ns) return names.has(ns[1]) ? "" : text;

  const side = head.match(/^import\s+(?:type\s+)?["'][^"']+["']$/);
  if (side) return text;

  const namedOnly = head.match(/^import\s+(type\s+)?\{([\s\S]*)\}$/);
  if (namedOnly) {
    const isType = Boolean(namedOnly[1]);
    const kept = splitSpecifiers(namedOnly[2]).filter((spec) => {
      const local = localName(spec);
      return !local || !names.has(local);
    });
    if (!kept.length) return "";
    const inner = kept.join(", ");
    return `import ${isType ? "type " : ""}{ ${inner} }${tail}`;
  }

  const mixed = head.match(
    /^import\s+(type\s+)?([A-Za-z_$][\w$]*)\s*(?:,\s*\{([\s\S]*)\})?$/,
  );
  if (mixed) {
    const isType = Boolean(mixed[1]);
    const def = mixed[2];
    const keepDefault = !names.has(def);
    const kept = mixed[3]
      ? splitSpecifiers(mixed[3]).filter((spec) => {
          const local = localName(spec);
          return !local || !names.has(local);
        })
      : [];
    if (!keepDefault && !kept.length) return "";
    if (!keepDefault) {
      return `import ${isType ? "type " : ""}{ ${kept.join(", ")} }${tail}`;
    }
    if (!kept.length) {
      return `import ${isType ? "type " : ""}${def}${tail}`;
    }
    return `import ${isType ? "type " : ""}${def}, { ${kept.join(", ")} }${tail}`;
  }

  return text;
}

let filesChanged = 0;
let specifiersRemoved = 0;

for (const report of reports) {
  if (!report.filePath.includes(`${join(root, "src")}`) && !report.filePath.includes(`${root}\\src\\`)) continue;
  const unused = (report.messages || []).filter(
    (m) =>
      (m.ruleId === "@typescript-eslint/no-unused-vars" || m.ruleId === "no-unused-vars") &&
      /^'([^']+)'/.test(m.message),
  );
  if (!unused.length) continue;

  const original = readFileSync(report.filePath, "utf8");
  const lines = original.split("\n");
  const byImport = new Map();

  for (const message of unused) {
    const name = message.message.match(/^'([^']+)'/)?.[1];
    if (!name) continue;
    const range = findImportRange(lines, message.line - 1);
    if (!range) continue;
    if (message.line - 1 < range.start || message.line - 1 > range.end) continue;
    const key = `${range.start}:${range.end}`;
    if (!byImport.has(key)) byImport.set(key, { ...range, names: new Set() });
    byImport.get(key).names.add(name);
  }

  if (!byImport.size) continue;

  const ranges = [...byImport.values()].sort((a, b) => b.start - a.start);
  let nextLines = lines.slice();
  for (const range of ranges) {
    const block = nextLines.slice(range.start, range.end + 1).join("\n");
    const rewritten = rewriteImport(block, range.names);
    if (rewritten === block) continue;
    specifiersRemoved += range.names.size;
    const replacement = rewritten ? rewritten.split("\n") : [];
    nextLines.splice(range.start, range.end - range.start + 1, ...replacement);
  }

  let src = nextLines.join("\n").replace(/\n{3,}/g, "\n\n");
  if (src !== original) {
    writeFileSync(report.filePath, src);
    filesChanged += 1;
    console.log("cleaned", report.filePath.slice(root.length + 1));
  }
}

console.log(`updated ${filesChanged} files, removed ~${specifiersRemoved} unused import names`);

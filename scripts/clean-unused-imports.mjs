import { readFileSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join } from "node:path";

throw new Error("Do not run this script. It strips substrings inside identifiers. Use scripts/safe-clean-unused-imports.mjs.");

const root = process.cwd();
const eslintBin = join(root, "node_modules/eslint/bin/eslint.js");
let raw;
try {
  raw = execFileSync(process.execPath, [eslintBin, ".", "-f", "json"], {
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
const importNodeTypes = new Set([
  "ImportSpecifier",
  "ImportDefaultSpecifier",
  "ImportNamespaceSpecifier",
]);

function stripSpecifier(block, name) {
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  let next = block
    .replace(new RegExp(`,\\s*(?:type\\s+)?${escaped}\\b(?:\\s+as\\s+\\w+)?`, "g"), "")
    .replace(new RegExp(`(?:type\\s+)?${escaped}\\b(?:\\s+as\\s+\\w+)?\\s*,\\s*`, "g"), "");
  next = next.replace(new RegExp(`(?:type\\s+)?${escaped}\\b(?:\\s+as\\s+\\w+)?`, "g"), "");
  return next;
}

function isEmptyNamedImport(block) {
  return /import\s+(?:type\s+)?\{\s*\}/.test(block) || /import\s+(?:type\s+)?\{[\s,]*\}/.test(block);
}

function isEmptySideImport(block) {
  return /^import\s+(?:type\s+)?from\s+["']/.test(block.trim());
}

let filesChanged = 0;
let specifiersRemoved = 0;

for (const report of reports) {
  if (report.filePath.includes(`${join(root, "scripts")}`) || report.filePath.includes("\\scripts\\")) continue;
  let src = readFileSync(report.filePath, "utf8");
  const srcLines = src.split(/\n/);
  const unused = (report.messages || []).filter((m) => {
    if (m.ruleId !== "@typescript-eslint/no-unused-vars" && m.ruleId !== "no-unused-vars") return false;
    if (importNodeTypes.has(m.nodeType)) return true;
    const line = srcLines[m.line - 1] || "";
    return /^\s*import\b/.test(line) || /[{,]\s*(?:type\s+)?[A-Za-z_$]/.test(line) && srcLines.slice(Math.max(0, m.line - 8), m.line).some((l) => /^\s*import\b/.test(l));
  });
  if (!unused.length) continue;
  const names = [...new Set(unused.map((m) => m.message.match(/^'([^']+)'/)?.[1]).filter(Boolean))];

  src = src.replace(/^import[\s\S]*?from\s+["'][^"']+["'];?/gm, (block) => {
    let next = block;
    for (const name of names) {
      const stripped = stripSpecifier(next, name);
      if (stripped !== next) specifiersRemoved++;
      next = stripped;
    }
    next = next.replace(/\{\s+,/g, "{ ").replace(/,\s*\}/g, " }").replace(/\{\s+\}/g, "{ }");
    if (isEmptyNamedImport(next) || isEmptySideImport(next)) return "";
    return next;
  });

  src = src.replace(/\n{3,}/g, "\n\n");

  const original = readFileSync(report.filePath, "utf8");
  if (src !== original) {
    writeFileSync(report.filePath, src);
    filesChanged++;
    console.log("cleaned", report.filePath.slice(root.length + 1));
  }
}

console.log(`updated ${filesChanged} files, removed ~${specifiersRemoved} unused import names`);

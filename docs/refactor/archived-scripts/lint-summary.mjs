import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const eslintBin = join(root, "node_modules/eslint/bin/eslint.js");
let raw;
try {
  raw = execFileSync(process.execPath, [eslintBin, "src", "-f", "json"], {
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
    stdio: ["ignore", "pipe", "pipe"],
  });
} catch (error) {
  raw = error.stdout;
  if (!raw) throw error;
}

const reports = JSON.parse(raw);
const unusedRules = new Set(["@typescript-eslint/no-unused-vars", "no-unused-vars"]);

function isImport(src, line) {
  const lines = src.split("\n");
  let i = line - 1;
  while (i >= 0) {
    if (/^\s*import\b/.test(lines[i])) {
      let end = i;
      while (
        end < lines.length &&
        !/from\s+["'][^"']+["']\s*;?\s*$/.test(lines[end]) &&
        !/^\s*import\s+["']/.test(lines[end])
      ) {
        end += 1;
      }
      return line - 1 >= i && line - 1 <= end;
    }
    if (/;\s*$/.test(lines[i]) && i < line - 1) return false;
    i -= 1;
    if (line - 1 - i > 40) return false;
  }
  return false;
}

const importUnused = [];
const other = [];
const errorRules = {};

for (const report of reports) {
  const src = readFileSync(report.filePath, "utf8");
  const rel = report.filePath.slice(root.length + 1);
  for (const message of report.messages || []) {
    if (message.severity === 2) {
      const rule = message.ruleId || "unknown";
      errorRules[rule] = (errorRules[rule] || 0) + 1;
    }
    if (!unusedRules.has(message.ruleId)) continue;
    const name = message.message.match(/^'([^']+)'/)?.[1];
    const rec = { file: rel, line: message.line, name, msg: message.message };
    if (isImport(src, message.line)) importUnused.push(rec);
    else other.push(rec);
  }
}

console.log("unused imports", importUnused.length);
for (const item of importUnused) console.log("  IMP", `${item.file}:${item.line}`, item.name);
console.log("other unused", other.length);
console.log("error rules", JSON.stringify(errorRules, null, 2));

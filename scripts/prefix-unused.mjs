import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const eslintBin = join(root, "node_modules/eslint/bin/eslint.js");
let raw;
try {
  raw = execFileSync(process.execPath, [eslintBin, ".", "-f", "json"], {
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
    stdio: ["ignore", "pipe", "pipe"],
  });
} catch (error) {
  raw = error.stdout;
  if (!raw) throw error;
}

const reports = JSON.parse(raw);
let files = 0;
for (const report of reports) {
  const unused = (report.messages || []).filter(
    (m) => m.ruleId === "@typescript-eslint/no-unused-vars" || m.ruleId === "no-unused-vars",
  );
  const unusedDirectives = (report.messages || []).filter((m) =>
    m.message.startsWith("Unused eslint-disable directive"),
  );
  if (!unused.length && !unusedDirectives.length) continue;

  const lines = readFileSync(report.filePath, "utf8").split("\n");
  for (const message of unused) {
    const name = message.message.match(/^'([^']+)'/)?.[1];
    if (!name || name.startsWith("_")) continue;
    const idx = message.line - 1;
    const line = lines[idx];
    if (!line) continue;
    const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const replaced = line.replace(new RegExp(`\\b${escaped}\\b`), `_${name}`);
    if (replaced !== line) lines[idx] = replaced;
  }
  for (const message of unusedDirectives.sort((a, b) => b.line - a.line)) {
    const idx = message.line - 1;
    if (/eslint-disable/.test(lines[idx])) lines.splice(idx, 1);
  }
  writeFileSync(report.filePath, lines.join("\n"));
  files += 1;
  console.log("prefixed", report.filePath.slice(root.length + 1));
}
console.log("updated", files, "files");

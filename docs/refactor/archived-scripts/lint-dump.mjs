import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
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
const rows = [];
const rules = {};
let errors = 0;
let warnings = 0;
for (const report of reports) {
  for (const message of report.messages || []) {
    if (message.severity === 2) errors += 1;
    else warnings += 1;
    const rule = message.ruleId || "unknown";
    rules[rule] = rules[rule] || { errors: 0, warnings: 0 };
    if (message.severity === 2) rules[rule].errors += 1;
    else rules[rule].warnings += 1;
    rows.push({
      severity: message.severity === 2 ? "error" : "warn",
      rule,
      file: report.filePath.slice(root.length + 1),
      line: message.line,
      message: message.message,
    });
  }
}

writeFileSync(join(root, "scripts/lint-dump.json"), JSON.stringify({ errors, warnings, rules, rows }, null, 2));
console.log(JSON.stringify({ errors, warnings, rules }, null, 2));
console.log("wrote scripts/lint-dump.json", rows.length);

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SRC = path.join(ROOT, "src");
const TEMPLATES = path.join(SRC, "components", "templates");

const KITS = [
  "meeting-notes-landing-page",
  "ai-visibility",
  "agenforce",
  "agency",
  "inference",
  "meeting-notes",
  "product",
  "notus",
  "saas",
];

const CODE_EXT = new Set([".ts", ".tsx", ".js", ".jsx", ".mjs", ".css", ".mdx", ".md", ".json"]);

function walk(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    if (fs.statSync(full).isDirectory()) walk(full, acc);
    else acc.push(full);
  }
  return acc;
}

function rewrite(code) {
  let next = code;
  for (const kit of KITS) {
    next = next.split(`src/components/${kit}`).join(`src/components/templates/${kit}`);
  }
  return next;
}

const undo = process.argv.includes("--undo");

if (undo) {
  for (const kit of KITS) {
    const from = path.join(TEMPLATES, kit);
    const to = path.join(SRC, "components", kit);
    if (fs.existsSync(from)) {
      fs.renameSync(from, to);
      console.log("moved back", kit);
    }
  }
  if (fs.existsSync(TEMPLATES) && fs.readdirSync(TEMPLATES).length === 0) {
    fs.rmdirSync(TEMPLATES);
  }
} else {
  fs.mkdirSync(TEMPLATES, { recursive: true });
  for (const kit of KITS) {
    const from = path.join(SRC, "components", kit);
    const to = path.join(TEMPLATES, kit);
    if (!fs.existsSync(from)) {
      console.log("skip missing", kit);
      continue;
    }
    if (fs.existsSync(to)) throw new Error(`target exists: ${to}`);
    fs.renameSync(from, to);
    console.log("moved", kit);
  }
}

const roots = [path.join(ROOT, "src"), path.join(ROOT, "scripts"), path.join(ROOT, "mdx-components.tsx")];
const files = [];
for (const r of roots) {
  if (fs.existsSync(r) && fs.statSync(r).isFile()) files.push(r);
  else files.push(...walk(r));
}

let changed = 0;
for (const file of files) {
  if (!CODE_EXT.has(path.extname(file))) continue;
  const orig = fs.readFileSync(file, "utf8");
  let next = orig;
  if (undo) {
    for (const kit of KITS) {
      next = next.split(`src/components/templates/${kit}`).join(`src/components/${kit}`);
    }
  } else {
    next = rewrite(orig);
  }
  if (next !== orig) {
    fs.writeFileSync(file, next);
    changed += 1;
  }
}
console.log("rewrote", changed, "files");

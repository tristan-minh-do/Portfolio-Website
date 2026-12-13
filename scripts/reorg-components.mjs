import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const COMPONENTS = path.join(ROOT, "src", "components");
const undo = process.argv.includes("--undo");
const phaseArg = process.argv.find((a) => a.startsWith("--phase="));
const phase = Number(phaseArg?.split("=")[1] || process.argv[process.argv.indexOf("--phase") + 1]);

if (!Number.isInteger(phase) || phase < 1) {
  console.error("usage: node scripts/reorg-components.mjs --phase N [--undo]");
  process.exit(1);
}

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

function abs(rel) {
  return path.join(ROOT, rel.replaceAll("/", path.sep));
}

function movePath(fromRel, toRel) {
  const from = abs(fromRel);
  const to = abs(toRel);
  if (!fs.existsSync(from)) throw new Error(`missing source: ${fromRel}`);
  if (fs.existsSync(to)) throw new Error(`target exists: ${toRel}`);
  fs.mkdirSync(path.dirname(to), { recursive: true });
  fs.renameSync(from, to);
  removeEmptyDirs(path.dirname(from));
  console.log("moved", fromRel, "->", toRel);
}

function removeEmptyDirs(start) {
  let dir = start;
  while (dir.startsWith(COMPONENTS) && dir !== COMPONENTS) {
    if (!fs.existsSync(dir)) {
      dir = path.dirname(dir);
      continue;
    }
    if (fs.readdirSync(dir).length === 0) {
      fs.rmdirSync(dir);
      dir = path.dirname(dir);
    } else break;
  }
}

function rewriteAll(pairs) {
  const sorted = [...pairs].sort((a, b) => b[0].length - a[0].length);
  const roots = [path.join(ROOT, "src"), path.join(ROOT, "mdx-components.tsx")];
  const files = [];
  for (const r of roots) {
    if (!fs.existsSync(r)) continue;
    if (fs.statSync(r).isFile()) files.push(r);
    else files.push(...walk(r));
  }
  let changed = 0;
  for (const file of files) {
    if (!CODE_EXT.has(path.extname(file))) continue;
    const orig = fs.readFileSync(file, "utf8");
    let next = orig;
    for (const [from, to] of sorted) next = next.split(from).join(to);
    if (next !== orig) {
      fs.writeFileSync(file, next);
      changed += 1;
    }
  }
  console.log("rewrote", changed, "files");
}

/**
 * Each phase: moves are [from, to] in forward direction.
 * rewrites are @/ path fragments (no leading @/).
 * extras run after forward moves / before reverse moves.
 */
const PHASES = {
  1: {
    name: "extract site chrome into layout/",
    moves: [
      ["src/components/layout/navbar", "src/components/layout/navbar"],
      ["src/components/layout/button.tsx", "src/components/layout/button.tsx"],
      ["src/components/layout/Logo.tsx", "src/components/layout/Logo.tsx"],
      ["src/components/layout/mode-toggle.tsx", "src/components/layout/mode-toggle.tsx"],
      ["src/components/layout/mode-toggle-alt.tsx", "src/components/layout/mode-toggle-alt.tsx"],
      ["src/components/layout/grouped-sidebar.tsx", "src/components/layout/grouped-sidebar.tsx"],
      ["src/components/layout/footer", "src/components/layout/footer"],
    ],
    rewrites: [
      ["src/components/layout/navbar", "src/components/layout/navbar"],
      ["src/components/layout/mode-toggle-alt", "src/components/layout/mode-toggle-alt"],
      ["src/components/layout/mode-toggle", "src/components/layout/mode-toggle"],
      ["src/components/layout/button", "src/components/layout/button"],
      ["src/components/layout/Logo", "src/components/layout/Logo"],
      ["src/components/layout/grouped-sidebar", "src/components/layout/grouped-sidebar"],
      ["src/components/layout/footer", "src/components/layout/footer"],
    ],
    extraForward() {
      const cta = abs("src/components/blocks/cta/waitlist-cta.tsx");
      const code = fs.readFileSync(cta, "utf8");
      const next = code.replace(
        'import { Button } from "./button";\n',
        'import { Button } from "@/src/components/layout/button";\n',
      );
      if (next === code) throw new Error("cta button import rewrite missed");
      fs.writeFileSync(cta, next);
      console.log("patched saas/cta button import");
    },
    extraUndo() {
      const cta = abs("src/components/blocks/cta/waitlist-cta.tsx");
      const code = fs.readFileSync(cta, "utf8");
      const next = code.replace(
        'import { Button } from "@/src/components/layout/button";\n',
        'import { Button } from "./button";\n',
      );
      if (next === code) throw new Error("cta button import undo missed");
      fs.writeFileSync(cta, next);
      console.log("restored saas/cta button import");
    },
  },
  2: {
    name: "nest meeting-notes landing under meeting-notes/landing",
    moves: [
      [
        "src/components/templates/meeting-notes/landing",
        "src/components/templates/meeting-notes/landing",
      ],
    ],
    rewrites: [
      [
        "src/components/templates/meeting-notes/landing",
        "src/components/templates/meeting-notes/landing",
      ],
    ],
  },
  3: {
    name: "move leftover saas kit into documents + sections/cta",
    moves: [
      ["src/components/templates/documents/product", "src/components/templates/documents/product"],
      ["src/components/templates/documents/project", "src/components/templates/documents/project"],
      ["src/components/blocks/cta/waitlist-cta.tsx", "src/components/blocks/cta/waitlist-cta.tsx"],
    ],
    rewrites: [
      ["src/components/templates/documents/product", "src/components/templates/documents/product"],
      ["src/components/templates/documents/project", "src/components/templates/documents/project"],
      ["src/components/blocks/cta/waitlist-cta", "src/components/blocks/cta/waitlist-cta"],
    ],
  },
  4: {
    name: "flatten agency kibo-ui / leftover bento-one / pricing folders",
    moves: [
      ["src/components/templates/agency/marquee", "src/components/templates/agency/marquee"],
      [
        "src/components/templates/agency/rounded-grid-pattern.tsx",
        "src/components/templates/agency/rounded-grid-pattern.tsx",
      ],
      [
        "src/components/templates/agency/testimonial.tsx",
        "src/components/templates/agency/testimonial.tsx",
      ],
    ],
    rewrites: [
      ["src/components/templates/agency/marquee", "src/components/templates/agency/marquee"],
      [
        "src/components/templates/agency/rounded-grid-pattern",
        "src/components/templates/agency/rounded-grid-pattern",
      ],
      ["src/components/templates/agency/testimonial", "src/components/templates/agency/testimonial"],
    ],
  },
  5: {
    name: "rename templates/ -> kits/ and blocks/ -> sections/",
    moves: [
      ["src/components/templates", "src/components/kits"],
      ["src/components/blocks", "src/components/sections"],
    ],
    rewrites: [
      ["src/components/templates/", "src/components/kits/"],
      ["src/components/blocks/", "src/components/sections/"],
    ],
  },
  6: {
    name: "flatten agenforce/ui/button",
    moves: [
      ["src/components/kits/agenforce/ui/button.tsx", "src/components/kits/agenforce/button.tsx"],
    ],
    rewrites: [
      ["src/components/kits/agenforce/ui/button", "src/components/kits/agenforce/button"],
    ],
    extraForward() {
      const hero = abs("src/components/kits/agenforce/hero.tsx");
      const code = fs.readFileSync(hero, "utf8");
      const next = code.replace('from "./ui/button"', 'from "./button"');
      if (next === code) throw new Error("agenforce hero button import rewrite missed");
      fs.writeFileSync(hero, next);
      console.log("patched agenforce/hero button import");
    },
    extraUndo() {
      const hero = abs("src/components/kits/agenforce/hero.tsx");
      const code = fs.readFileSync(hero, "utf8");
      const next = code.replace('from "./button"', 'from "./ui/button"');
      if (next === code) throw new Error("agenforce hero button import undo missed");
      fs.writeFileSync(hero, next);
      console.log("restored agenforce/hero button import");
    },
  },
  7: {
    name: "rename sections/layout -> sections/content (avoid clashing with site layout/)",
    moves: [
      ["src/components/sections/layout", "src/components/sections/content"],
    ],
    rewrites: [
      ["src/components/sections/layout/", "src/components/sections/content/"],
    ],
  },
  8: {
    name: "flatten layout/footer folder to footer.tsx",
    moves: [
      ["src/components/layout/footer/index.tsx", "src/components/layout/footer.tsx"],
    ],
    rewrites: [],
  },
};

const spec = PHASES[phase];
if (!spec) {
  console.error("unknown phase", phase, "valid:", Object.keys(PHASES).join(", "));
  process.exit(1);
}

console.log(`phase ${phase}: ${spec.name}${undo ? " (UNDO)" : ""}`);

if (undo) {
  if (spec.extraUndo) spec.extraUndo();
  rewriteAll(spec.rewrites.map(([from, to]) => [to, from]));
  for (const [from, to] of [...spec.moves].reverse()) movePath(to, from);
} else {
  for (const [from, to] of spec.moves) movePath(from, to);
  rewriteAll(spec.rewrites);
  if (spec.extraForward) spec.extraForward();
}

console.log("done");

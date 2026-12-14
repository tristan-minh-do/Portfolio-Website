/**
 * Collapse each kit into ui.tsx / components.tsx / pages.tsx.
 * Tokens stay in src/theme.ts; kit ui files re-export them.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const KITS = path.join(ROOT, "src/components/kits");

function abs(rel) {
  return path.normalize(path.join(ROOT, rel));
}

function read(file) {
  return fs.readFileSync(file, "utf8");
}

function hasUseClient(code) {
  return /^["']use client["']/.test(code.trimStart());
}

const IMPORT_HEAD =
  /^(?:[ \t]*import(?:[\s\S]*?)from\s*['"][^'"]+['"][ \t]*;?|[ \t]*import\s+['"][^'"]+['"][ \t]*;?|[ \t]*export\s+(?:type\s+)?\{[\s\S]*?\}\s*from\s*['"][^'"]+['"][ \t]*;?)[ \t]*\r?\n?/;

function peel(code) {
  let rest = code.replace(/^\uFEFF/, "");
  const client = hasUseClient(rest);
  rest = rest.replace(/^["']use client["'];?[ \t]*\r?\n/, "");
  const imports = [];
  while (true) {
    const m = rest.match(IMPORT_HEAD);
    if (!m) break;
    imports.push(m[0].trim());
    rest = rest.slice(m[0].length);
  }
  return { client, imports, body: rest.replace(/^\r?\n+/, "") };
}

function specOf(stmt) {
  const m = stmt.match(/['"]([^'"]+)['"]\s*;?$/);
  return m ? m[1] : null;
}

function resolveSpec(fromFile, spec) {
  let target;
  if (spec.startsWith("@/")) target = path.join(ROOT, spec.slice(2));
  else if (spec.startsWith(".")) target = path.resolve(path.dirname(fromFile), spec);
  else return null;
  const candidates = [
    target,
    target + ".tsx",
    target + ".ts",
    path.join(target, "index.tsx"),
    path.join(target, "index.ts"),
  ];
  for (const c of candidates) {
    if (fs.existsSync(c) && fs.statSync(c).isFile()) return path.normalize(c);
  }
  return path.normalize(target);
}

function importPathFrom(fromFile, destFile) {
  const fromDir = path.dirname(fromFile);
  const destNoExt = destFile.replace(/\.(tsx|ts)$/, "");
  const rel = path.relative(fromDir, destNoExt).replaceAll("\\", "/");
  if (rel.startsWith(".")) return rel;
  return "./" + rel;
}

function concatGroup(sources, dest) {
  const destAbs = abs(dest);
  const sourceAbs = sources.map(abs);
  let client = false;
  const importStmts = [];
  const seenImport = new Set();
  const bodies = [];

  for (const file of sourceAbs) {
    if (!fs.existsSync(file)) throw new Error("missing " + file);
    const raw = read(file);
    if (hasUseClient(raw)) client = true;
    const { imports, body } = peel(raw);
    for (const stmt of imports) {
      const spec = specOf(stmt);
      if (spec) {
        const resolved = resolveSpec(file, spec);
        if (resolved && sourceAbs.includes(path.normalize(resolved))) continue;
      }
      const key = stmt.replace(/\s+/g, " ");
      if (seenImport.has(key)) continue;
      seenImport.add(key);
      importStmts.push(stmt.endsWith(";") ? stmt : stmt + ";");
    }
    if (body.trim()) {
      const label = path.relative(ROOT, file).replaceAll("\\", "/");
      bodies.push(`/* --- ${label} --- */\n${body.trim()}\n`);
    }
  }

  const header = [
    client ? `"use client";\n` : "",
    importStmts.join("\n"),
    importStmts.length ? "\n\n" : "",
    bodies.join("\n"),
  ].join("");

  fs.mkdirSync(path.dirname(destAbs), { recursive: true });
  fs.writeFileSync(destAbs, header.replace(/\n{3,}/g, "\n\n"));
  return { destAbs, sourceAbs };
}

const GROUPS = [
  // agency
  {
    dest: "src/components/kits/agency/ui.tsx",
    sources: [
      "src/components/kits/agency/theme.ts",
      "src/components/kits/agency/container.tsx",
      "src/components/kits/agency/page-header.tsx",
      "src/components/kits/agency/logo.tsx",
      "src/components/kits/agency/button.tsx",
      "src/components/kits/agency/testimonial.tsx",
      "src/components/kits/agency/marquee/index.tsx",
      "src/components/kits/agency/sliding-number.tsx",
      "src/components/kits/agency/rounded-grid-pattern.tsx",
      "src/components/kits/agency/icons/logo.tsx",
      "src/components/kits/agency/icons/general.tsx",
      "src/components/kits/agency/icons/card-pin.tsx",
    ],
  },
  {
    dest: "src/components/kits/agency/components.tsx",
    sources: [
      "src/components/kits/agency/bento-two/cards/grid-patten-depth.tsx",
      "src/components/kits/agency/bento-two/cards/cta-card.tsx",
      "src/components/kits/agency/bento-two/cards/metrics.tsx",
      "src/components/kits/agency/bento-two/cards/brands-marquee.tsx",
      "src/components/kits/agency/bento-two/cards/quotes.tsx",
      "src/components/kits/agency/bento-two/cards/bottom-marquee.tsx",
    ],
  },
  {
    dest: "src/components/kits/agency/pages.tsx",
    sources: [
      "src/components/kits/agency/hero/globe-light.tsx",
      "src/components/kits/agency/hero/light-above.tsx",
      "src/components/kits/agency/hero/stars.tsx",
      "src/components/kits/agency/hero/gradient-grid.tsx",
      "src/components/kits/agency/hero/index.tsx",
      "src/components/kits/agency/about/index.tsx",
      "src/components/kits/agency/projects/index.tsx",
      "src/components/kits/agency/bento-two/index.tsx",
    ],
  },
  // agenforce
  {
    dest: "src/components/kits/agenforce/ui.tsx",
    sources: ["src/components/kits/agenforce/ui.tsx"],
  },
  {
    dest: "src/components/kits/agenforce/components.tsx",
    sources: [
      "src/components/kits/agenforce/icons/index.tsx",
      "src/components/kits/agenforce/icons/bento-icons.tsx",
      "src/components/kits/agenforce/illustrations/grid.tsx",
      "src/components/kits/agenforce/landing-images.tsx",
      "src/components/kits/agenforce/features-tertiary/skeletons/first.tsx",
      "src/components/kits/agenforce/features-tertiary/skeletons/second.tsx",
      "src/components/kits/agenforce/features-tertiary/skeletons/third.tsx",
      "src/components/kits/agenforce/features-tertiary/skeletons/four.tsx",
    ],
  },
  {
    dest: "src/components/kits/agenforce/pages.tsx",
    sources: [
      "src/components/kits/agenforce/hero.tsx",
      "src/components/kits/agenforce/features-tertiary/index.tsx",
    ],
  },
  // ai-visibility
  {
    dest: "src/components/kits/ai-visibility/ui.tsx",
    sources: ["src/components/kits/ai-visibility/ui.tsx"],
  },
  {
    dest: "src/components/kits/ai-visibility/components.tsx",
    sources: [
      "src/components/kits/ai-visibility/faux.tsx",
      "src/components/kits/ai-visibility/logos.tsx",
    ],
  },
  {
    dest: "src/components/kits/ai-visibility/pages.tsx",
    sources: [
      "src/components/kits/ai-visibility/features.tsx",
      "src/components/kits/ai-visibility/how-it-works.tsx",
      "src/components/kits/ai-visibility/ladder.tsx",
      "src/components/kits/ai-visibility/product-panel.tsx",
      "src/components/kits/ai-visibility/testimonials.tsx",
      "src/components/kits/ai-visibility/answers.tsx",
    ],
  },
  // documents
  {
    dest: "src/components/kits/documents/ui.tsx",
    sources: ["src/components/kits/documents/product/document-ui.tsx"],
  },
  {
    dest: "src/components/kits/documents/components.tsx",
    sources: [
      "src/components/kits/documents/product/productDocument-01.tsx",
      "src/components/kits/documents/product/productDocument-02.tsx",
      "src/components/kits/documents/product/productDocument-03.tsx",
    ],
  },
  {
    dest: "src/components/kits/documents/pages.tsx",
    sources: [
      "src/components/kits/documents/product/index.tsx",
      "src/components/kits/documents/project/index.tsx",
    ],
  },
  // inference
  {
    dest: "src/components/kits/inference/ui.tsx",
    sources: ["src/components/kits/inference/ui.tsx"],
  },
  {
    dest: "src/components/kits/inference/components.tsx",
    sources: [
      "src/components/kits/inference/dashboard.tsx",
      "src/components/kits/inference/metering.tsx",
    ],
  },
  {
    dest: "src/components/kits/inference/pages.tsx",
    sources: [
      "src/components/kits/inference/hero.tsx",
      "src/components/kits/inference/features.tsx",
      "src/components/kits/inference/developers.tsx",
      "src/components/kits/inference/workflows.tsx",
      "src/components/kits/inference/pricing.tsx",
      "src/components/kits/inference/cta.tsx",
      "src/components/kits/inference/footer.tsx",
    ],
  },
  // meeting-notes
  {
    dest: "src/components/kits/meeting-notes/ui.tsx",
    sources: ["src/components/kits/meeting-notes/ui.tsx"],
  },
  {
    dest: "src/components/kits/meeting-notes/components.tsx",
    sources: ["src/components/kits/meeting-notes/app-window.tsx"],
  },
  {
    dest: "src/components/kits/meeting-notes/pages.tsx",
    sources: [
      "src/components/kits/meeting-notes/hero.tsx",
      "src/components/kits/meeting-notes/features.tsx",
      "src/components/kits/meeting-notes/how-it-works.tsx",
      "src/components/kits/meeting-notes/devices.tsx",
      "src/components/kits/meeting-notes/team.tsx",
      "src/components/kits/meeting-notes/cta.tsx",
    ],
  },
  {
    dest: "src/components/kits/meeting-notes/landing/ui.tsx",
    sources: ["src/components/kits/meeting-notes/landing/ui.tsx"],
  },
  {
    dest: "src/components/kits/meeting-notes/landing/components.tsx",
    sources: ["src/components/kits/meeting-notes/landing/app-window.tsx"],
  },
  {
    dest: "src/components/kits/meeting-notes/landing/pages.tsx",
    sources: [
      "src/components/kits/meeting-notes/landing/navbar.tsx",
      "src/components/kits/meeting-notes/landing/hero.tsx",
      "src/components/kits/meeting-notes/landing/features.tsx",
      "src/components/kits/meeting-notes/landing/how-it-works.tsx",
      "src/components/kits/meeting-notes/landing/devices.tsx",
      "src/components/kits/meeting-notes/landing/team.tsx",
      "src/components/kits/meeting-notes/landing/cta.tsx",
      "src/components/kits/meeting-notes/landing/logo-wall.tsx",
      "src/components/kits/meeting-notes/landing/footer.tsx",
    ],
  },
  // notus
  {
    dest: "src/components/kits/notus/ui.tsx",
    sources: ["src/components/kits/notus/primitives.tsx"],
  },
  {
    dest: "src/components/kits/notus/components.tsx",
    sources: [
      "src/components/kits/notus/icons/card-icons.tsx",
      "src/components/kits/notus/icons/bento-icons.tsx",
      "src/components/kits/notus/icons/general.tsx",
      "src/components/kits/notus/agentic-intelligence/card.tsx",
      "src/components/kits/notus/agentic-intelligence/skeletons.tsx",
      "src/components/kits/notus/how-it-works/skeletons.tsx",
    ],
  },
  {
    dest: "src/components/kits/notus/pages.tsx",
    sources: [
      "src/components/kits/notus/how-it-works/index.tsx",
      "src/components/kits/notus/agentic-intelligence/index.tsx",
      "src/components/kits/notus/benefits.tsx",
    ],
  },
  // product
  {
    dest: "src/components/kits/product/ui.tsx",
    sources: [
      "src/components/kits/product/ui.tsx",
      "src/components/kits/product/mark.tsx",
    ],
  },
  {
    dest: "src/components/kits/product/components.tsx",
    sources: ["src/components/kits/product/modals.tsx"],
  },
  {
    dest: "src/components/kits/product/pages.tsx",
    sources: [
      "src/components/kits/product/hero.tsx",
      "src/components/kits/product/features.tsx",
    ],
  },
];

const moved = new Map();
const destSet = new Set();

for (const group of GROUPS) {
  const { destAbs, sourceAbs } = concatGroup(group.sources, group.dest);
  destSet.add(destAbs);
  for (const src of sourceAbs) moved.set(src, destAbs);
}

const SPEC_RE =
  /((?:\bfrom\b|\bimport\b|\brequire\s*\(|@import|url)\s*(?:\(\s*)?)(['"])([^'"]+)\2/g;

function rewriteFile(file) {
  const orig = read(file);
  const next = orig.replace(SPEC_RE, (full, prefix, q, spec) => {
    if (!spec.startsWith(".") && !spec.startsWith("@/")) return full;
    const resolved = resolveSpec(file, spec);
    if (!resolved) return full;
    const dest = moved.get(path.normalize(resolved));
    if (!dest) return full;
    if (path.normalize(dest) === path.normalize(file)) return full;
    const replacement = dest.startsWith(path.join(ROOT, "src"))
      ? "@/src/" + path.relative(path.join(ROOT, "src"), dest).replaceAll("\\", "/").replace(/\.(tsx|ts)$/, "")
      : importPathFrom(file, dest);
    return `${prefix}${q}${replacement}${q}`;
  });
  if (next !== orig) fs.writeFileSync(file, next);
}

function walk(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    const st = fs.statSync(full);
    if (st.isDirectory()) walk(full, acc);
    else if (/\.(tsx|ts|jsx|js|mjs)$/.test(name)) acc.push(full);
  }
  return acc;
}

const rewriteRoots = [
  path.join(ROOT, "src"),
  ...["mdx-components.tsx"].map((f) => path.join(ROOT, f)).filter((f) => fs.existsSync(f)),
];
for (const root of rewriteRoots) {
  const files = fs.statSync(root).isDirectory() ? walk(root) : [root];
  for (const file of files) rewriteFile(file);
}

// Drop same-file imports that rewrite left behind (spec still points at self via @/)
for (const dest of destSet) {
  const code = read(dest);
  const { client, imports, body } = peel(code);
  const kept = [];
  for (const stmt of imports) {
    const spec = specOf(stmt);
    if (!spec) {
      kept.push(stmt);
      continue;
    }
    const resolved = resolveSpec(dest, spec);
    if (resolved && path.normalize(resolved) === dest) continue;
    const destOfSpec = resolved ? moved.get(path.normalize(resolved)) : null;
    if (destOfSpec && path.normalize(destOfSpec) === dest) continue;
    kept.push(stmt);
  }
  const header = [
    client ? `"use client";\n` : "",
    kept.join("\n"),
    kept.length ? "\n\n" : "",
    body,
  ].join("");
  fs.writeFileSync(dest, header.replace(/\n{3,}/g, "\n\n"));
}

let deleted = 0;
for (const [src, dest] of moved) {
  if (path.normalize(src) === path.normalize(dest)) continue;
  if (fs.existsSync(src)) {
    fs.unlinkSync(src);
    deleted++;
  }
}

function rmEmpty(dir) {
  if (!fs.existsSync(dir) || !fs.statSync(dir).isDirectory()) return;
  for (const name of fs.readdirSync(dir)) rmEmpty(path.join(dir, name));
  if (fs.readdirSync(dir).length === 0) fs.rmdirSync(dir);
}
rmEmpty(KITS);

console.log("DELETED", deleted);
console.log(
  "KIT_FILES",
  walk(KITS).length,
);

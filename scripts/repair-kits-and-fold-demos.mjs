/**
 * 1) Hoist kit imports, drop same-file imports, rewrite leftover old paths.
 * 2) Fold *-demo.tsx into the UI file they import from.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SRC = path.join(ROOT, "src");

function walk(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    const st = fs.statSync(full);
    if (st.isDirectory()) walk(full, acc);
    else if (/\.(tsx|ts)$/.test(name)) acc.push(full);
  }
  return acc;
}

function read(file) {
  return fs.readFileSync(file, "utf8");
}

const IMPORT_RE =
  /^[ \t]*import(?:[\s\S]*?)from\s*['"]([^'"]+)['"][ \t]*;?[ \t]*\r?\n?|^[ \t]*import\s+['"]([^'"]+)['"][ \t]*;?[ \t]*\r?\n?/gm;

function splitImports(code) {
  const imports = [];
  const body = code.replace(IMPORT_RE, (stmt, specA, specB) => {
    imports.push({ stmt: stmt.trim().replace(/;?\s*$/, ";"), spec: specA || specB });
    return "";
  });
  return { imports, body };
}

function localExports(code) {
  const names = new Set();
  for (const re of [
    /export\s+(?:async\s+)?function\s+(\w+)/g,
    /export\s+const\s+(\w+)/g,
    /export\s+class\s+(\w+)/g,
    /export\s+type\s+(\w+)/g,
    /export\s+interface\s+(\w+)/g,
    /export\s+enum\s+(\w+)/g,
  ]) {
    for (const m of code.matchAll(re)) names.add(m[1]);
  }
  for (const m of code.matchAll(/export\s+(?:type\s+)?\{([^}]+)\}/g)) {
    if (/\bfrom\b/.test(m[0])) continue;
    for (const part of m[1].split(",")) {
      const bits = part.trim().split(/\s+as\s+/);
      const name = (bits[1] || bits[0] || "").trim();
      if (name) names.add(name);
    }
  }
  return names;
}

function importedNames(stmt) {
  const names = [];
  const def = stmt.match(/^import\s+(\w+)\s+from/);
  if (def) names.push(def[1]);
  const brace = stmt.match(/import\s+(?:type\s+)?\{([^}]+)\}/);
  if (brace) {
    for (const part of brace[1].split(",")) {
      const bits = part.trim().split(/\s+as\s+/);
      const name = (bits[1] || bits[0] || "").replace(/^type\s+/, "").trim();
      if (name) names.push(name);
    }
  }
  return names;
}

function kitOf(file) {
  const rel = path.relative(path.join(SRC, "components/kits"), file).replaceAll("\\", "/");
  if (rel.startsWith("..")) return null;
  const parts = rel.split("/");
  if (parts[0] === "meeting-notes" && parts[1] === "landing") {
    return path.join(SRC, "components/kits/meeting-notes/landing");
  }
  return path.join(SRC, "components/kits", parts[0]);
}

function existsModule(fromFile, spec) {
  let target;
  if (spec.startsWith("@/")) target = path.join(ROOT, spec.slice(2));
  else if (spec.startsWith(".")) target = path.resolve(path.dirname(fromFile), spec);
  else return true;
  const candidates = [target, target + ".tsx", target + ".ts", path.join(target, "index.tsx"), path.join(target, "index.ts")];
  return candidates.some((c) => fs.existsSync(c) && fs.statSync(c).isFile());
}

function rewriteBrokenSpec(file, spec) {
  if (existsModule(file, spec)) return spec;
  const kitDir = kitOf(file);
  if (!kitDir) return spec;
  const to = (name) =>
    "@/src/" + path.relative(SRC, path.join(kitDir, name)).replaceAll("\\", "/").replace(/\.(tsx|ts)$/, "");

  if (/\/hero\/(globe-light|light-above|stars|gradient-grid)/.test(spec)) return null;
  if (/primitives(?:\.tsx)?$/.test(spec) || spec.endsWith("/primitives")) return to("ui");
  if (/(^|\/)ui$/.test(spec) || spec.endsWith("/ui.tsx")) return to("ui");
  if (
    /skeletons/.test(spec) ||
    /\/icons(\/|$)/.test(spec) ||
    /\/card$/.test(spec) ||
    /illustrations/.test(spec) ||
    /landing-images/.test(spec)
  ) {
    return to("components");
  }
  return spec;
}

function repairKitFile(file) {
  const orig = read(file);
  const client = /^["']use client["']/.test(orig.trimStart());
  let rest = orig.replace(/^\uFEFF/, "").replace(/^["']use client["'];?[ \t]*\r?\n/, "");
  const { imports, body } = splitImports(rest);
  const locals = localExports(orig);
  const seen = new Set();
  const kept = [];

  for (const item of imports) {
    let spec = item.spec;
    const rewritten = rewriteBrokenSpec(file, spec);
    if (rewritten === null) continue;
    spec = rewritten;
    const names = importedNames(item.stmt);
    if (names.length && names.every((n) => locals.has(n))) continue;
    let stmt = item.stmt.replace(item.spec, spec);
    if (spec !== item.spec) {
      stmt = item.stmt.replace(item.spec, spec);
    }
    const destSelf =
      kitOf(file) &&
      (spec.endsWith("/" + path.basename(file, path.extname(file))) ||
        spec === "@/src/" + path.relative(SRC, file).replaceAll("\\", "/").replace(/\.(tsx|ts)$/, ""));
    if (destSelf) continue;
    const key = stmt.replace(/\s+/g, " ");
    if (seen.has(key)) continue;
    seen.add(key);
    kept.push(stmt.endsWith(";") ? stmt : stmt + ";");
  }

  const next = [client ? `"use client";\n` : "", kept.join("\n"), kept.length ? "\n\n" : "", body.replace(/^\r?\n+/, "")]
    .join("")
    .replace(/\n{3,}/g, "\n\n");
  if (next !== orig) fs.writeFileSync(file, next);
}

const kitFiles = walk(path.join(SRC, "components/kits"));
for (const file of kitFiles) repairKitFile(file);

/* -------------------------------------------------------------------------- */
/* Fold demos into the UI file they wrap                                       */
/* -------------------------------------------------------------------------- */

const DEMO_TARGETS = [
  ["src/components/sections/demos/sticky-scroll-reveal-demo.tsx", "src/components/ui/sticky-scroll-reveal.tsx"],
  ["src/components/sections/demos/notch-demo.tsx", "src/components/ui/notch.tsx"],
  ["src/components/sections/demos/apple-cards-carousel-demo.tsx", "src/components/ui/apple-cards-carousel.tsx"],
  ["src/components/sections/demos/timeline-demo.tsx", "src/components/ui/timeline.tsx"],
  ["src/components/sections/demos/timeline-horizontal-demo.tsx", "src/components/ui/timeline-horizontal.tsx"],
  ["src/components/sections/demos/liquid-glass-demo.tsx", "src/components/ui/liquid-glass.tsx"],
  ["src/components/sections/hero/hero-parallax-demo.tsx", "src/components/ui/hero-parallax.tsx"],
  ["src/components/sections/hero/macbook-scroll-demo.tsx", "src/components/ui/macbook-scroll.tsx"],
  ["src/components/sections/demos/animated-beam-demo.tsx", "src/components/ui/animated-beam.tsx"],
  ["src/components/sections/demos/animated-beam-multi.tsx", "src/components/ui/animated-beam.tsx"],
  ["src/components/sections/demos/animated-beam-bi.tsx", "src/components/ui/animated-beam.tsx"],
  ["src/components/sections/demos/animated-beam-one.tsx", "src/components/ui/animated-beam.tsx"],
];

function posix(p) {
  return p.replaceAll("\\", "/");
}

function foldDemo(demoRel, uiRel) {
  const demo = path.join(ROOT, demoRel);
  const ui = path.join(ROOT, uiRel);
  if (!fs.existsSync(demo) || !fs.existsSync(ui)) {
    console.log("SKIP missing", demoRel);
    return false;
  }
  const uiCode = read(ui);
  let demoCode = read(demo).replace(/^\uFEFF/, "").replace(/^["']use client["'];?[ \t]*\r?\n/, "");
  const uiSpecPoss = [
    "@/src/" + posix(path.relative(SRC, ui)).replace(/\.(tsx|ts)$/, ""),
  ];
  const { imports, body } = splitImports(demoCode);
  const extraImports = [];
  for (const item of imports) {
    const spec = item.spec;
    const resolvedUi =
      uiSpecPoss.includes(spec) ||
      spec.endsWith("/" + path.basename(ui, path.extname(ui)));
    if (resolvedUi) continue;
    extraImports.push(item.stmt.endsWith(";") ? item.stmt : item.stmt + ";");
  }
  let next = uiCode;
  if (!/^["']use client["']/.test(next.trimStart()) && /["']use client["']/.test(read(demo))) {
    next = `"use client";\n` + next.replace(/^["']use client["'];?\s*/, "");
  }
  if (extraImports.length) {
    const peeled = next.replace(/^["']use client["'];?[ \t]*\r?\n/, "");
    const client = /^["']use client["']/.test(next.trimStart());
    next = (client ? `"use client";\n` : "") + extraImports.join("\n") + "\n" + peeled;
  }
  next = next.replace(/\s*$/, "") + "\n\n/* --- " + posix(demoRel) + " --- */\n" + body.trim() + "\n";
  fs.writeFileSync(ui, next);
  return true;
}

const movedDemos = new Map();
for (const [demo, ui] of DEMO_TARGETS) {
  if (foldDemo(demo, ui)) {
    movedDemos.set(path.normalize(path.join(ROOT, demo)), path.normalize(path.join(ROOT, ui)));
  }
}

const SPEC_RE =
  /((?:\bfrom\b|\bimport\b)\s*(?:\(\s*)?)(['"])([^'"]+)\2/g;

function rewriteFile(file) {
  const orig = read(file);
  const next = orig.replace(SPEC_RE, (full, prefix, q, spec) => {
    if (!spec.startsWith(".") && !spec.startsWith("@/")) return full;
    let target;
    if (spec.startsWith("@/")) target = path.join(ROOT, spec.slice(2));
    else target = path.resolve(path.dirname(file), spec);
    const candidates = [target, target + ".tsx", target + ".ts", path.join(target, "index.tsx")];
    for (const c of candidates) {
      const dest = movedDemos.get(path.normalize(c));
      if (dest) {
        const alias = "@/src/" + posix(path.relative(SRC, dest)).replace(/\.(tsx|ts)$/, "");
        return `${prefix}${q}${alias}${q}`;
      }
    }
    return full;
  });
  if (next !== orig) fs.writeFileSync(file, next);
}

for (const file of walk(SRC)) rewriteFile(file);

let deleted = 0;
for (const [demo, dest] of movedDemos) {
  if (demo !== dest && fs.existsSync(demo)) {
    fs.unlinkSync(demo);
    deleted++;
  }
}

console.log("DEMOS_DELETED", deleted);
console.log("KIT_FILES", walk(path.join(SRC, "components/kits")).length);

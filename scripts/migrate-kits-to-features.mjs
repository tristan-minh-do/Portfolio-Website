import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const KITS = path.join(ROOT, "src/components/kits");
const FEATURES = path.join(ROOT, "src/components/features");

function walk(dir) {
  const out = [];
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) out.push(...walk(p));
    else out.push(p);
  }
  return out;
}

function rewriteFromSpecs(code, fromFile, destFile) {
  const destDir = path.dirname(destFile);
  return code.replace(/from ["']([^"']+)["']/g, (_m, spec) => {
    let abs;
    if (spec.startsWith("@/")) {
      abs = path.join(ROOT, spec.slice(2));
    } else {
      abs = path.resolve(path.dirname(fromFile), spec);
    }
    // If the spec points at a directory, keep it as a directory import.
    const candidates = [
      abs,
      abs + ".tsx",
      abs + ".ts",
      path.join(abs, "index.tsx"),
      path.join(abs, "index.ts"),
    ];
    const existing = candidates.find((c) => fs.existsSync(c) && fs.statSync(c).isFile());
    const target = existing ?? abs;
    let rel = path.relative(destDir, target).replaceAll("\\", "/");
    if (!rel.startsWith(".")) rel = `./${rel}`;
    rel = rel.replace(/\/index\.tsx?$/, "").replace(/\.tsx?$/, "");
    return `from "${rel}"`;
  });
}

// 1. Collapse product/ui.tsx + ui/mark.tsx into ui/index.tsx
const productUiFile = path.join(FEATURES, "product/ui.tsx");
const productUiDir = path.join(FEATURES, "product/ui");
const productUiIndex = path.join(productUiDir, "index.tsx");
if (fs.existsSync(productUiFile) && fs.existsSync(productUiDir)) {
  let body = fs.readFileSync(productUiFile, "utf8").trimEnd();
  if (!body.includes('from "./mark"')) body += `\nexport * from "./mark";\n`;
  else body += "\n";
  fs.writeFileSync(productUiIndex, body);
  fs.unlinkSync(productUiFile);
  console.log("moved product/ui.tsx -> product/ui/index.tsx");
}

// 2. Keep meeting-notes landing components under landing/
const landingAppSrc = path.join(FEATURES, "meeting-notes/components/landing/app-window.tsx");
const landingAppDest = path.join(FEATURES, "meeting-notes/landing/components/app-window.tsx");
if (fs.existsSync(landingAppSrc)) {
  fs.mkdirSync(path.dirname(landingAppDest), { recursive: true });
  fs.renameSync(landingAppSrc, landingAppDest);
  const leftoverDir = path.dirname(landingAppSrc);
  if (fs.existsSync(leftoverDir) && fs.readdirSync(leftoverDir).length === 0) {
    fs.rmdirSync(leftoverDir);
  }
  console.log("moved landing app-window under landing/components");
}

// 3. Place kit barrels as features/*/index.ts when the target is a folder
const kitFiles = walk(KITS).filter((f) => f.endsWith(".tsx"));
for (const kitFile of kitFiles) {
  const rel = path.relative(KITS, kitFile).replaceAll("\\", "/");
  const featureRel = rel.replace(/\.tsx$/, "");
  const featureDir = path.join(FEATURES, featureRel);
  const featureFile = path.join(FEATURES, rel);

  if (fs.existsSync(featureFile) && fs.statSync(featureFile).isFile()) {
    console.log("skip (implementation file)", rel);
    continue;
  }

  const dest = path.join(featureDir, "index.ts");
  fs.mkdirSync(featureDir, { recursive: true });
  const raw = fs.readFileSync(kitFile, "utf8");
  const next = rewriteFromSpecs(raw, kitFile, dest);
  fs.writeFileSync(dest, next);
  console.log("barrel", path.relative(ROOT, dest));
}

// 4. Rewrite remaining kits imports across src
function rewriteTree(dir) {
  for (const file of walk(dir)) {
    if (!/\.(tsx|ts)$/.test(file)) continue;
    if (file.includes(`${path.sep}kits${path.sep}`)) continue;
    const before = fs.readFileSync(file, "utf8");
    const after = before.replaceAll("@/src/components/kits/", "@/src/components/features/");
    if (after !== before) {
      fs.writeFileSync(file, after);
      console.log("retarget", path.relative(ROOT, file));
    }
  }
}
rewriteTree(path.join(ROOT, "src"));
console.log("done");

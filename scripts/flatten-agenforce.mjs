import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const KIT = path.join(ROOT, "src", "components", "templates", "agenforce");
const INNER = path.join(KIT, "components");
const undo = process.argv.includes("--undo");

const CODE_EXT = new Set([".ts", ".tsx", ".js", ".jsx", ".mjs"]);

function walk(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    if (fs.statSync(full).isDirectory()) walk(full, acc);
    else acc.push(full);
  }
  return acc;
}

function rewriteAll(from, to) {
  const files = [...walk(path.join(ROOT, "src")), ...walk(path.join(ROOT, "scripts"))];
  let n = 0;
  for (const file of files) {
    if (!CODE_EXT.has(path.extname(file))) continue;
    const orig = fs.readFileSync(file, "utf8");
    if (!orig.includes(from)) continue;
    fs.writeFileSync(file, orig.split(from).join(to));
    n += 1;
  }
  return n;
}

function patch(rel, pairs) {
  const file = path.join(KIT, rel);
  if (!fs.existsSync(file)) throw new Error(`missing ${rel}`);
  let code = fs.readFileSync(file, "utf8");
  for (const [a, b] of pairs) {
    if (!code.includes(a)) throw new Error(`${rel} missing ${a}`);
    code = code.split(a).join(b);
  }
  fs.writeFileSync(file, code);
}

if (undo) {
  fs.mkdirSync(INNER, { recursive: true });
  for (const name of fs.readdirSync(KIT)) {
    if (name === "components" || name === "icons" || name === "illustrations") continue;
    fs.renameSync(path.join(KIT, name), path.join(INNER, name));
    console.log("moved back", name);
  }
  rewriteAll(
    "src/components/templates/agenforce/",
    "src/components/templates/agenforce/",
  );
  rewriteAll(
    "src/components/templates/agenforce/icons",
    "src/components/templates/agenforce/icons",
  );
  rewriteAll(
    "src/components/templates/agenforce/illustrations",
    "src/components/templates/agenforce/illustrations",
  );
} else {
  if (!fs.existsSync(INNER)) throw new Error("agenforce/components missing");
  for (const name of fs.readdirSync(INNER)) {
    const from = path.join(INNER, name);
    const to = path.join(KIT, name);
    if (fs.existsSync(to)) throw new Error(`target exists ${to}`);
    fs.renameSync(from, to);
    console.log("lifted", name);
  }
  fs.rmdirSync(INNER);
  console.log(
    "rewrote alias in",
    rewriteAll(
      "src/components/templates/agenforce/",
      "src/components/templates/agenforce/",
    ),
    "files",
  );
  patch("features-tertiary/index.tsx", [
    ['from "../../components/container"', 'from "../container"'],
  ]);
  patch("features-secondary/index.tsx", [
    ['from "../../components/container"', 'from "../container"'],
    ['from "../../icons"', 'from "../icons"'],
  ]);
  patch("features-secondary/skeletons/second.tsx", [
    ['from "../../../components/logo"', 'from "../../logo"'],
    ['from "../../../icons"', 'from "../../icons"'],
  ]);
  patch("features-secondary/skeletons/first.tsx", [
    ['from "../../../icons"', 'from "../../icons"'],
  ]);
  patch("features-tertiary/skeletons/first.tsx", [
    ['from "../../../icons/bento-icons"', 'from "../../icons/bento-icons"'],
  ]);
  patch("features-tertiary/skeletons/four.tsx", [
    ['from "../../../icons"', 'from "../../icons"'],
  ]);
  patch("features-tertiary/skeletons/third.tsx", [
    ['from "../../../illustrations/grid"', 'from "../../illustrations/grid"'],
  ]);
  patch("features-tertiary/skeletons/second.tsx", [
    ['from "../../../components/logo"', 'from "../../logo"'],
  ]);
}

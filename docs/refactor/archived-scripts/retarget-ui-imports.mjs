import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const UI = path.join(ROOT, "src/components/ui");

const FOLDER_OF = {
  button: "primitives",
  card: "primitives",
  chart: "primitives",
  "gooey-input": "primitives",
  notch: "primitives",
  "aurora-background": "effects",
  "noise-background": "effects",
  vortex: "effects",
  "shooting-stars": "effects",
  "stars-background": "effects",
  ripple: "effects",
  lamp: "effects",
  "liquid-glass": "effects",
  "hero-highlight": "effects",
  "google-gemini-effect": "effects",
  "3d-marquee": "effects",
  "text-animation-blur-fade-in": "animation",
  "encrypted-text": "animation",
  "sticky-scroll-reveal": "animation",
  "container-scroll-animation": "animation",
  "container-text-flip": "animation",
  "layout-text-flip": "animation",
  "dia-text-reveal": "animation",
  "canvas-text": "animation",
  "animated-beam": "animation",
  "animated-testimonials": "animation",
  "apple-cards-carousel": "animation",
  timeline: "data-display",
  "timeline-horizontal": "data-display",
  "icon-cloud": "data-display",
  globe: "data-display",
  "glyph-matrix": "data-display",
  "images-badge": "data-display",
  terminal: "data-display",
  "macbook-scroll": "data-display",
  "hero-parallax": "data-display",
  "compare-slider": "data-display",
  "use-outside-click": "hooks",
};

const names = Object.keys(FOLDER_OF).sort((a, b) => b.length - a.length);
const re = new RegExp(
  `@/src/components/ui/(${names.map((n) => n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})(?=["'/])`,
  "g",
);

function walk(dir) {
  const out = [];
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) out.push(...walk(p));
    else if (/\.(tsx|ts)$/.test(ent.name)) out.push(p);
  }
  return out;
}

for (const file of walk(path.join(ROOT, "src"))) {
  const before = fs.readFileSync(file, "utf8");
  const after = before.replace(re, (_m, name) => `@/src/components/ui/${FOLDER_OF[name]}/${name}`);
  if (after !== before) {
    fs.writeFileSync(file, after);
    console.log("retarget", path.relative(ROOT, file));
  }
}

for (const name of names) {
  const stub = path.join(UI, `${name}.tsx`);
  if (!fs.existsSync(stub)) continue;
  const text = fs.readFileSync(stub, "utf8");
  if (text.includes(`from "./${FOLDER_OF[name]}/`)) {
    fs.unlinkSync(stub);
    console.log("delete stub", `${name}.tsx`);
  }
}
console.log("done");

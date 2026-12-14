import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const BLOCKS = path.join(ROOT, "src", "components", "blocks");
const undo = process.argv.includes("--undo");

const GROUPS = {
  layout: [
    "grouped-sidebar",
    "blog-content-with-toc",
    "fullscreen-carousel",
    "generate-reveal",
  ],
  hero: [
    "hero-with-generated-prompt",
    "hero-parallax-demo",
    "hero-section-with-hub",
    "lamp-demo",
    "aurora-background-demo",
    "container-scroll-animation-demo",
    "google-gemini-effect-demo",
    "macbook-scroll-demo",
    "container-text-flip-demo",
  ],
  cta: [
    "cta-with-right-gradient-and-animation",
    "cta-with-masonry-images",
    "cta-with-features",
    "cta",
  ],
  features: [
    "feature-section-bento-skeleton-for-misc",
    "feature-section-bento-skeletons",
    "feature-section-with-centered-skeleton",
    "feature-section-with-horizontal-skeletons",
    "feature-section-with-vertical-grids",
    "features-with-stacked-isometric-boxes",
    "features-with-sticky-scroll",
    "features-section-demo-2",
    "multi-level-features-with-illustrations",
    "folder-illustration",
    "fey-cards",
  ],
  forms: [
    "contact-form-grid-with-details",
    "login-form-with-gradient",
    "premium-auth-split",
    "pricing-with-switch",
  ],
  demos: [
    "animated-testimonials-demo",
    "apple-cards-carousel-demo",
    "images-badge-demo-2",
    "liquid-glass-demo",
    "logos-with-blur-flip",
    "noise-background-demo",
    "sticky-scroll-reveal-demo",
    "timeline-horizontal-demo",
    "frequently-asked-questions-accordion",
    "animated-beam-demo",
    "animated-beam-multi",
    "animated-beam-one",
    "animated-beam-bi",
    "3d-marquee-demo",
    "compare-slider",
    "notch-demo",
    "terminal-demo",
    "timeline-demo",
  ],
};

const MOVES = [];
for (const [group, names] of Object.entries(GROUPS)) {
  for (const name of names) MOVES.push({ group, name });
}
MOVES.sort((a, b) => b.name.length - a.name.length);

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

function rewriteTree(dirFn) {
  const files = [...walk(path.join(ROOT, "src")), ...walk(path.join(ROOT, "scripts"))];
  let n = 0;
  for (const file of files) {
    if (!CODE_EXT.has(path.extname(file))) continue;
    const orig = fs.readFileSync(file, "utf8");
    const next = dirFn(orig);
    if (next !== orig) {
      fs.writeFileSync(file, next);
      n += 1;
    }
  }
  return n;
}

if (undo) {
  for (const { group, name } of MOVES) {
    const from = path.join(BLOCKS, group, `${name}.tsx`);
    const to = path.join(BLOCKS, `${name}.tsx`);
    if (fs.existsSync(from)) fs.renameSync(from, to);
  }
  rewriteTree((code) => {
    let next = code;
    for (const { group, name } of MOVES) {
      const re = new RegExp(
        `src/components/blocks/${group}/${name.replace(/[.*+?^${}()|[\\]\\\\]/g, "\\$&")}(?=['"])`,
        "g",
      );
      next = next.replace(re, `src/components/blocks/${name}`);
    }
    return next;
  });
  for (const group of Object.keys(GROUPS)) {
    const dir = path.join(BLOCKS, group);
    if (fs.existsSync(dir) && fs.readdirSync(dir).length === 0) fs.rmdirSync(dir);
  }
} else {
  for (const group of Object.keys(GROUPS)) {
    fs.mkdirSync(path.join(BLOCKS, group), { recursive: true });
  }
  for (const { group, name } of MOVES) {
    const from = path.join(BLOCKS, `${name}.tsx`);
    const to = path.join(BLOCKS, group, `${name}.tsx`);
    if (!fs.existsSync(from)) throw new Error(`missing ${name}.tsx`);
    if (fs.existsSync(to)) throw new Error(`exists ${to}`);
    fs.renameSync(from, to);
    console.log(`blocks/${group}/${name}.tsx`);
  }
  const leftover = fs.readdirSync(BLOCKS).filter((n) => n.endsWith(".tsx"));
  if (leftover.length) throw new Error(`unmapped blocks: ${leftover.join(", ")}`);

  const changed = rewriteTree((code) => {
    let next = code;
    for (const { group, name } of MOVES) {
      const re = new RegExp(
        `src/components/blocks/${name.replace(/[.*+?^${}()|[\\]\\\\]/g, "\\$&")}(?=['"])`,
        "g",
      );
      next = next.replace(re, `src/components/blocks/${group}/${name}`);
    }
    return next;
  });
  console.log("rewrote", changed, "files");
}

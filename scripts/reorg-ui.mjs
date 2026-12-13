import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const UI = path.join(ROOT, "src/components/ui");

const MAP = {
  primitives: ["button.tsx", "card.tsx", "chart.tsx", "gooey-input.tsx", "notch.tsx"],
  effects: [
    "aurora-background.tsx",
    "noise-background.tsx",
    "vortex.tsx",
    "shooting-stars.tsx",
    "stars-background.tsx",
    "ripple.tsx",
    "lamp.tsx",
    "liquid-glass.tsx",
    "hero-highlight.tsx",
    "google-gemini-effect.tsx",
    "3d-marquee.tsx",
  ],
  animation: [
    "text-animation-blur-fade-in.tsx",
    "encrypted-text.tsx",
    "sticky-scroll-reveal.tsx",
    "container-scroll-animation.tsx",
    "container-text-flip.tsx",
    "layout-text-flip.tsx",
    "dia-text-reveal.tsx",
    "canvas-text.tsx",
    "animated-beam.tsx",
    "animated-testimonials.tsx",
    "apple-cards-carousel.tsx",
  ],
  "data-display": [
    "timeline.tsx",
    "timeline-horizontal.tsx",
    "icon-cloud.tsx",
    "globe.tsx",
    "glyph-matrix.tsx",
    "images-badge.tsx",
    "terminal.tsx",
    "macbook-scroll.tsx",
    "hero-parallax.tsx",
    "compare-slider.tsx",
  ],
  hooks: ["use-outside-click.tsx"],
};

function hasDefault(file) {
  return /export default /.test(fs.readFileSync(file, "utf8"));
}

for (const [folder, files] of Object.entries(MAP)) {
  const dir = path.join(UI, folder);
  fs.mkdirSync(dir, { recursive: true });
  for (const name of files) {
    const from = path.join(UI, name);
    const to = path.join(dir, name);
    if (!fs.existsSync(from)) {
      console.log("skip missing", name);
      continue;
    }
    if (fs.existsSync(to)) {
      console.log("already moved", name);
      continue;
    }
    let body = fs.readFileSync(from, "utf8");
    body = body.replace('from "./vortex"', 'from "@/src/components/ui/vortex"');
    body = body.replace('from "./canvas-text"', 'from "@/src/components/ui/canvas-text"');
    fs.writeFileSync(to, body);
    const stubLines = [
      `export * from "./${folder}/${name.replace(/\.tsx$/, "")}";`,
    ];
    if (hasDefault(to)) stubLines.push(`export { default } from "./${folder}/${name.replace(/\.tsx$/, "")}";`);
    const stub = stubLines.join("\n") + "\n";
    fs.writeFileSync(from, stub.endsWith("\n") ? stub : stub + "\n");
    console.log(`${name} -> ${folder}/${name}`);
  }
}
console.log("done");

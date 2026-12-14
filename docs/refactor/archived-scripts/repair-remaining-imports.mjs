import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = join(process.cwd(), "src");
const files = [];
function walk(dir) {
  for (const name of readdirSync(dir)) {
    const abs = join(dir, name);
    if (statSync(abs).isDirectory()) walk(abs);
    else if (/\.(tsx|ts)$/.test(name)) files.push(abs);
  }
}
walk(root);

let changed = 0;
for (const file of files) {
  let src = readFileSync(file, "utf8");
  const before = src;

  src = src.replace(/^import type \{ MarqueeProps as  \} from "react-fast-marquee";\r?\n/gm, "");
  src = src.replace(/^import \* as  from "@radix-ui\/react-label";\r?\n/gm, "");
  src = src.replace(
    `import { animate, type AnimationPlaybackControls } from "";`,
    `import { animate, type AnimationPlaybackControls } from "motion/react";`,
  );
  src = src.replace(
    `import { useReducedMotion } from "/react";`,
    `import { useReducedMotion } from "motion/react";`,
  );
  src = src.replace(
    `import { AnimatePresence, motion, useReducedMotion, useMotionValue } from "motion/react";`,
    `import { AnimatePresence, motion, useReducedMotion } from "motion/react";`,
  );
  src = src.replace(
    `import { AnimatePresence, motion, useReducedMotion, useTransform, useAnimate, useAnimationFrame, useSpring, useMotionValue } from "motion/react";`,
    `import { AnimatePresence, motion, useReducedMotion, useTransform, useAnimate, useAnimationFrame, useSpring } from "motion/react";`,
  );

  src = src.replace(/\n{3,}/g, "\n\n");

  if (src !== before) {
    writeFileSync(file, src);
    changed++;
    console.log("repaired", file.slice(process.cwd().length + 1));
  }
}
console.log("repaired", changed, "files");

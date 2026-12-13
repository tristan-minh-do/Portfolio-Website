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
  src = src.replaceAll("useuseState", "useState");
  src = src.replaceAll(`import { Nav } from "@/src/components/layout/navbar"`, `import { NavBar } from "@/src/components/layout/navbar"`);
  src = src.replaceAll("citedTheme as citedTokens as  }", "citedTheme as THEME, citedTokens as TOKENS }");
  src = src.replaceAll("citedTheme as parleyTheme as  }", "citedTheme as THEME, parleyTheme as TOKENS }");
  src = src.replaceAll("parleyTheme as  }", "parleyTheme as TOKENS }");
  src = src.replaceAll("citedTokens as  }", "citedTokens as TOKENS }");
  src = src.replaceAll("citedTheme as THEME, citedTokens as parleyTheme }", "citedTheme as THEME, citedTokens as TOKENS, parleyTheme }");
  src = src.replaceAll("{ React as RoundedGridPattern, SlidingNumber }", "{ RoundedGridPattern, SlidingNumber }");
  src = src.replaceAll("{ Button, React as  }", "{ Button, RoundedGridPattern }");
  src = src.replaceAll("{ React as  }", "{ RoundedGridPattern }");
  src = src.replaceAll("MarqueeItem, React as  }", "MarqueeItem, RoundedGridPattern }");
  src = src.replaceAll("{ Card as  }", "{ Card }");
  src = src.replaceAll("Card as  }", "Card }");
  src = src.replaceAll("{ Button as  }", "{ Button }");
  src = src.replaceAll("type PointerEvent as  }", "type PointerEvent }");
  src = src.replaceAll("type KeyboardEvent as  }", "type KeyboardEvent }");
  src = src.replaceAll("type MarqueeProps as  }", "type MarqueeProps }");
  src = src.replaceAll("import React, { } from \"react\";", "import React from \"react\";");
  src = src.replace(
    /import \{ productEase as productFontMono as productFontSans as productFontSerif as productMono as productSerif as productTheme as productTokens as  \} from "@\/src\/theme";/,
    `import { productEase as EASE, productFontMono as FONT_MONO, productFontSans as FONT_SANS, productFontSerif as FONT_SERIF, productMono as MONO, productSerif as SERIF, productTheme as THEME, productTokens as TOKENS } from "@/src/theme";`,
  );
  src = src.replace(/, type KeyboardEvent \}/g, " }");
  src = src.replace(/type KeyboardEvent, type ReactNode, type KeyboardEvent \}/g, "type KeyboardEvent, type ReactNode }");
  if (src !== before) {
    writeFileSync(file, src);
    changed++;
    console.log("repaired", file.slice(process.cwd().length + 1));
  }
}
console.log("repaired", changed, "files");

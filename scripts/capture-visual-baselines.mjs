/**
 * Captures original visual baselines for the refactor.
 * Usage: node scripts/capture-visual-baselines.mjs
 * Requires a running server at PLAYWRIGHT_BASE_URL (default http://127.0.0.1:3000).
 *
 * Never auto-overwrite to hide regressions — treat docs/refactor/baselines/original
 * as immutable after the first successful capture unless the user regenerates.
 */
import { chromium } from "@playwright/test";
import fs from "node:fs/promises";
import path from "node:path";

const BASE = process.env.PLAYWRIGHT_BASE_URL ?? "http://127.0.0.1:3000";
const OUT = path.join("docs", "refactor", "baselines", "original");

const ROUTES = [
  "/",
  "/about/designer",
  "/about/vision",
  "/about/work",
  "/auth",
  "/contact",
  "/miscellaneous",
  "/meeting-notes-landing-page",
  "/projects/devAI",
  "/projects/devAI/blenderPlugin",
  "/projects/devAI/dandelion",
  "/projects/devAI/vibeData",
  "/projects/productDes",
  "/projects/productDes/pulse",
  "/projects/productDes/rollWell",
  "/projects/productDes/urborist",
  "/projects/webDev",
  "/this-route-does-not-exist-404",
];

const VIEWPORTS = [
  { name: "360x800", width: 360, height: 800 },
  { name: "390x844", width: 390, height: 844 },
  { name: "430x932", width: 430, height: 932 },
  { name: "768x1024", width: 768, height: 1024 },
  { name: "1024x768", width: 1024, height: 768 },
  { name: "1280x800", width: 1280, height: 800 },
  { name: "1440x900", width: 1440, height: 900 },
  { name: "1920x1080", width: 1920, height: 1080 },
];

function slug(route) {
  return route === "/" ? "home" : route.replace(/^\//, "").replace(/\//g, "__");
}

async function main() {
  await fs.mkdir(OUT, { recursive: true });
  const browser = await chromium.launch();
  const context = await browser.newContext({
    colorScheme: "light",
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  const manifest = [];

  for (const vp of VIEWPORTS) {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    for (const route of ROUTES) {
      const url = `${BASE}${route}`;
      const res = await page.goto(url, { waitUntil: "networkidle", timeout: 60_000 });
      await page.waitForTimeout(400);
      await page.evaluate(async () => {
        if (document.fonts?.ready) await document.fonts.ready;
      });

      const file = `${slug(route)}__${vp.name}.png`;
      const dest = path.join(OUT, file);
      await page.screenshot({ path: dest, fullPage: true });
      manifest.push({
        route,
        viewport: vp.name,
        file,
        status: res?.status() ?? null,
      });
      console.log(`captured ${file} (${res?.status()})`);
    }
  }

  await fs.writeFile(
    path.join(OUT, "manifest.json"),
    JSON.stringify({ capturedAt: new Date().toISOString(), base: BASE, items: manifest }, null, 2),
  );
  await browser.close();
  console.log(`done — ${manifest.length} screenshots in ${OUT}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

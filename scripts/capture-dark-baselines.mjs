/**
 * Captures dark-theme full-page baselines for key routes (subset).
 * Requires server at PLAYWRIGHT_BASE_URL (default http://127.0.0.1:3000).
 */
import { chromium } from "@playwright/test";
import fs from "node:fs/promises";
import path from "node:path";

const BASE = process.env.PLAYWRIGHT_BASE_URL ?? "http://127.0.0.1:3000";
const OUT = path.join("docs", "refactor", "baselines", "original-dark");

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
  { name: "390x844", width: 390, height: 844 },
  { name: "1280x800", width: 1280, height: 800 },
];

function slug(route) {
  return route === "/" ? "home" : route.replace(/^\//, "").replace(/\//g, "__");
}

async function main() {
  await fs.mkdir(OUT, { recursive: true });
  const browser = await chromium.launch();
  const context = await browser.newContext({
    colorScheme: "dark",
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  const manifest = [];

  for (const vp of VIEWPORTS) {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    for (const route of ROUTES) {
      const res = await page.goto(`${BASE}${route}`, {
        waitUntil: "networkidle",
        timeout: 60_000,
      });
      await page.evaluate(async () => {
        document.documentElement.classList.add("dark");
        if (document.fonts?.ready) await document.fonts.ready;
      });
      await page.waitForTimeout(400);
      const file = `${slug(route)}__${vp.name}.png`;
      await page.screenshot({ path: path.join(OUT, file), fullPage: true });
      manifest.push({ route, viewport: vp.name, file, status: res?.status() ?? null });
      console.log(`captured ${file}`);
    }
  }

  await fs.writeFile(
    path.join(OUT, "manifest.json"),
    JSON.stringify({ capturedAt: new Date().toISOString(), base: BASE, theme: "dark", items: manifest }, null, 2),
  );
  await browser.close();
  console.log(`done — ${manifest.length} dark screenshots`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

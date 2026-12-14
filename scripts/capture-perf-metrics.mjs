/**
 * Collects Navigation Timing / paint metrics via Playwright for key routes.
 * Not a Lighthouse substitute, but comparable before/after evidence.
 */
import { chromium } from "@playwright/test";
import fs from "node:fs/promises";
import path from "node:path";

const BASE = process.env.PLAYWRIGHT_BASE_URL ?? "http://127.0.0.1:3000";
const OUT = path.join("docs", "refactor", "perf", "nav-metrics.json");

const ROUTES = ["/", "/about/work", "/projects/webDev", "/projects/productDes/pulse"];

async function measure(page, route) {
  await page.goto(`${BASE}${route}`, { waitUntil: "networkidle", timeout: 60_000 });
  await page.waitForTimeout(300);
  return page.evaluate(() => {
    const nav = performance.getEntriesByType("navigation")[0];
    const paints = Object.fromEntries(
      performance.getEntriesByType("paint").map((p) => [p.name, Math.round(p.startTime)]),
    );
    return {
      domContentLoaded: nav ? Math.round(nav.domContentLoadedEventEnd) : null,
      loadEvent: nav ? Math.round(nav.loadEventEnd) : null,
      transferSize: nav?.transferSize ?? null,
      encodedBodySize: nav?.encodedBodySize ?? null,
      ...paints,
    };
  });
}

async function main() {
  const browser = await chromium.launch();
  const page = await browser.newPage({
    viewport: { width: 1280, height: 800 },
    reducedMotion: "reduce",
  });
  const items = [];
  for (const route of ROUTES) {
    const metrics = await measure(page, route);
    items.push({ route, ...metrics });
    console.log(route, metrics);
  }
  await fs.mkdir(path.dirname(OUT), { recursive: true });
  await fs.writeFile(
    OUT,
    JSON.stringify({ capturedAt: new Date().toISOString(), base: BASE, items }, null, 2),
  );
  await browser.close();
  console.log(`wrote ${OUT}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

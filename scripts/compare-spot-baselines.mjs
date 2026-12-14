/**
 * Spot visual compare against frozen originals (does NOT update originals).
 * Usage: node scripts/compare-spot-baselines.mjs
 * Requires server at PLAYWRIGHT_BASE_URL (default http://127.0.0.1:3000).
 */
import { chromium } from "@playwright/test";
import fs from "node:fs/promises";
import path from "node:path";
import { PNG } from "pngjs";
import pixelmatch from "pixelmatch";

const BASE = process.env.PLAYWRIGHT_BASE_URL ?? "http://127.0.0.1:3000";
const ORIGINALS = path.join("docs", "refactor", "baselines", "original");
const OUT = path.join("docs", "refactor", "baselines", "spot-check");

/** Keep small — full gallery stays in originals. */
const SPOT = [
  { route: "/", slug: "home" },
  { route: "/contact", slug: "contact" },
  { route: "/projects/devAI/blenderPlugin", slug: "projects__devAI__blenderPlugin" },
  { route: "/projects/devAI/vibeData", slug: "projects__devAI__vibeData" },
];

const VIEWPORTS = [
  { name: "390x844", width: 390, height: 844 },
  { name: "1280x800", width: 1280, height: 800 },
];

/** Allow tiny AA noise; fail loudly above this. */
const MAX_DIFF_RATIO = 0.002;

async function readPng(filePath) {
  const buf = await fs.readFile(filePath);
  return PNG.sync.read(buf);
}

function cropTo(png, width, height) {
  const out = new PNG({ width, height });
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const src = (png.width * y + x) << 2;
      const dst = (width * y + x) << 2;
      out.data[dst] = png.data[src];
      out.data[dst + 1] = png.data[src + 1];
      out.data[dst + 2] = png.data[src + 2];
      out.data[dst + 3] = png.data[src + 3];
    }
  }
  return out;
}

function diffRatio(a, b) {
  const width = Math.min(a.width, b.width);
  const height = Math.min(a.height, b.height);
  const sizeNote =
    a.width !== b.width || a.height !== b.height
      ? `cropped overlap ${width}x${height} (was ${a.width}x${a.height} vs ${b.width}x${b.height})`
      : null;
  const left = a.width === width && a.height === height ? a : cropTo(a, width, height);
  const right = b.width === width && b.height === height ? b : cropTo(b, width, height);
  const diff = new PNG({ width, height });
  const mismatched = pixelmatch(left.data, right.data, diff.data, width, height, {
    threshold: 0.1,
  });
  return {
    ratio: mismatched / (width * height),
    mismatched,
    diff,
    reason: sizeNote,
  };
}

async function main() {
  await fs.mkdir(OUT, { recursive: true });
  const browser = await chromium.launch();
  const context = await browser.newContext({
    colorScheme: "light",
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  const results = [];

  for (const vp of VIEWPORTS) {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    for (const spot of SPOT) {
      const name = `${spot.slug}__${vp.name}.png`;
      const originalPath = path.join(ORIGINALS, name);
      const currentPath = path.join(OUT, `current__${name}`);
      const diffPath = path.join(OUT, `diff__${name}`);

      await page.goto(`${BASE}${spot.route}`, {
        waitUntil: "networkidle",
        timeout: 60_000,
      });
      await page.evaluate(async () => {
        if (document.fonts?.ready) await document.fonts.ready;
      });
      // Wait out route loader / heavy-route settle when present.
      await page
        .locator("[data-page-loader]")
        .first()
        .waitFor({ state: "detached", timeout: 8_000 })
        .catch(() => {});
      await page.waitForTimeout(1_200);
      await page.screenshot({ path: currentPath, fullPage: true });

      let entry = {
        route: spot.route,
        viewport: vp.name,
        file: name,
        status: "missing-original",
      };

      try {
        await fs.access(originalPath);
        const original = await readPng(originalPath);
        const current = await readPng(currentPath);
        const { ratio, mismatched, diff, reason } = diffRatio(original, current);
        if (diff) {
          await fs.writeFile(diffPath, PNG.sync.write(diff));
        }
        const ok = ratio <= MAX_DIFF_RATIO;
        entry = {
          route: spot.route,
          viewport: vp.name,
          file: name,
          status: ok ? "pass" : "fail",
          ratio,
          mismatched,
          note: reason,
          maxDiffRatio: MAX_DIFF_RATIO,
        };
      } catch (error) {
        entry = {
          ...entry,
          status: "error",
          error: String(error),
        };
      }

      results.push(entry);
      console.log(
        `${entry.status.toUpperCase()} ${name}` +
          (entry.ratio != null ? ` ratio=${entry.ratio.toFixed(6)}` : "") +
          (entry.note ? ` (${entry.note})` : ""),
      );
    }
  }

  await browser.close();
  const reportPath = path.join(OUT, "report.json");
  await fs.writeFile(
    reportPath,
    JSON.stringify(
      {
        capturedAt: new Date().toISOString(),
        base: BASE,
        maxDiffRatio: MAX_DIFF_RATIO,
        results,
      },
      null,
      2,
    ),
  );

  const failed = results.filter((r) => r.status !== "pass");
  console.log(`\nWrote ${reportPath}`);
  console.log(`${results.length - failed.length}/${results.length} passed`);
  if (failed.length) {
    process.exitCode = 1;
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

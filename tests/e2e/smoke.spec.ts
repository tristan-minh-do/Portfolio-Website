import { test, expect } from "@playwright/test";

import { ROUTES } from "./routes";

test.describe("route smoke", () => {
  for (const route of ROUTES) {
    test(`loads ${route}`, async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (err) => errors.push(String(err)));

      const response = await page.goto(route, { waitUntil: "domcontentloaded" });
      await page.waitForTimeout(500);

      if (route.includes("404")) {
        expect(response?.status()).toBe(404);
      } else {
        expect(response?.ok()).toBeTruthy();
      }

      expect(errors, `console pageerrors on ${route}`).toEqual([]);
    });
  }
});

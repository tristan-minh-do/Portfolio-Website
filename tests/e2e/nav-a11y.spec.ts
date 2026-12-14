import { test, expect } from "@playwright/test";

test.describe("nav accessibility", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("mobile menu opens as dialog and closes on Escape", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });

    const openMenu = page.getByRole("button", { name: "Open menu" });
    await expect(openMenu).toBeVisible();
    await expect(openMenu).toBeInViewport();
    await openMenu.click();

    const dialog = page.getByRole("dialog", { name: "Mobile navigation" });
    await expect(dialog).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(dialog).toHaveCount(0);
  });

  test("skip link targets main content", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });

    await page.keyboard.press("Tab");
    const skip = page.getByRole("link", { name: /skip to content/i });
    await expect(skip).toBeFocused();

    await skip.press("Enter");
    await expect(page.locator("#top")).toBeVisible();
  });
});

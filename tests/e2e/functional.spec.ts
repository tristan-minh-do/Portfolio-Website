import { test, expect } from "@playwright/test";

test.describe("functional inventory", () => {
  test("contact form exposes labeled fields and does not navigate on submit", async ({
    page,
  }) => {
    await page.goto("/contact", { waitUntil: "domcontentloaded" });

    await expect(page.getByLabel("Full name")).toBeVisible();
    await expect(page.getByLabel("Email Address")).toBeVisible();
    await expect(page.getByLabel("Company")).toBeVisible();
    await expect(page.getByLabel("Message")).toBeVisible();

    await page.getByLabel("Full name").fill("Test User");
    await page.getByRole("button", { name: "Send message" }).click();
    await expect(page).toHaveURL(/\/contact/);
  });

  test("theme toggle flips html.dark class", async ({ page }) => {
    await page.goto("/contact", { waitUntil: "domcontentloaded" });

    const html = page.locator("html");
    await expect
      .poll(async () => html.evaluate((el) => el.classList.contains("dark")))
      .toBeDefined();

    const before = await html.evaluate((el) => el.classList.contains("dark"));
    await page.getByRole("button", { name: "Toggle theme" }).first().click();
    await expect
      .poll(async () => html.evaluate((el) => el.classList.contains("dark")))
      .not.toBe(before);
  });

  test("primary nav reaches contact", async ({ page }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await page.setViewportSize({ width: 1280, height: 800 });

    await page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "Contact" }).click();
    await expect(page).toHaveURL(/\/contact/);
  });
});

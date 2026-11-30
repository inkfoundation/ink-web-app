import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test.describe("Home Page", () => {
  test.skip("has title", async ({ page }) => {
    await expect(page).toHaveTitle(/Home/);
  });
});

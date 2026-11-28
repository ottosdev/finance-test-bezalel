import { expect, test } from "@playwright/test";

// T-01 proof: Playwright starts the app (pointed at the test database) and the page opens.
test("the empty page opens", async ({ page }) => {
  const response = await page.goto("/");
  expect(response?.status()).toBe(200);
  await expect(page.locator("main")).toBeAttached();
});

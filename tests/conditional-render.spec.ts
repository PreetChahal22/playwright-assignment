import { test, expect } from "@playwright/test";

test("conditional login flow", async ({ page }) => {
  await page.goto(
    "https://claude.ai/public/artifacts/1e02a9a5-4f20-4f19-a7ba-6c3f16c6eab9",
    { waitUntil: "domcontentloaded" },
  );
  const iframeLocator = page.locator('iframe[title="Claude content"]');
  await iframeLocator.waitFor({ state: "visible" });
  const frame = page.frameLocator('iframe[title="Claude content"]');

  const flakySelectorsTab = frame.locator('button[data-tab="selectors"]');
  await expect(flakySelectorsTab).toBeVisible();
  await expect(flakySelectorsTab).toBeEnabled();
  await flakySelectorsTab.click();

  await frame.locator('button[data-testid="login-admin"]').click();
  await frame
    .locator('[data-testid="loading-section"]')
    .waitFor({ state: "detached" });
  await expect(frame.locator('[data-testid="admin-panel"]')).toBeVisible();
  await frame.locator('button[data-testid="logout-button"]').click();
  await frame.locator('[data-testid="login-standard"]').click();
  const standardPanel = frame.locator('div[data-testid="standard-panel"]');

  // Verify Standard Panel is visible
  await expect(standardPanel).toBeVisible();

  // verify its text content
  await expect(standardPanel).toContainText("User Dashboard");

  await expect(frame.locator('[data-testid="admin-panel"]')).toHaveCount(0);
});

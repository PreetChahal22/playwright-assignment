import { test, expect } from "@playwright/test";

test("lazy list", async ({ page }) => {
  await page.goto(
    "https://claude.ai/public/artifacts/1e02a9a5-4f20-4f19-a7ba-6c3f16c6eab9",
    { waitUntil: "domcontentloaded" },
  );

  const frame = page.frameLocator('[title="Claude content"]');
  await expect(frame.locator('button[data-tab="timing"]')).toBeEnabled();
  for (let i = 0; i < 3; i++) {
    const loadMoreButton = frame.getByTestId("load-more");
    // wait until button is visible & enabled
    await expect(loadMoreButton).toBeVisible();
    await expect(loadMoreButton).toBeEnabled();
    await loadMoreButton.click();
    // wait for loading to start
    await expect(loadMoreButton).toBeDisabled();
    // wait for loading to finish
    await expect(loadMoreButton).toBeEnabled();
  }

  const itemCount = frame.locator('[data-testid="item-count"]'); // adjust selector if needed
  await expect(itemCount).toHaveText("15");

  const items = frame.locator('[data-testid^="list-item-"]');

  const activeCount = await items
    .locator("span", { hasText: "active" })
    .count();
  expect(activeCount).toBeGreaterThan(0);

  const pendingCount = await items
    .locator("span", { hasText: "pending" })
    .count();

  expect(pendingCount).toBeGreaterThan(0);
});

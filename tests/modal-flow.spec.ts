import { test, expect } from "@playwright/test";

test("modal confirmation flow", async ({ page }) => {
  await page.goto(
    "https://claude.ai/public/artifacts/1e02a9a5-4f20-4f19-a7ba-6c3f16c6eab9",
    { waitUntil: "domcontentloaded" },
  );

  const iframeLocator = page.locator('iframe[title="Claude content"]');
  
  await iframeLocator.waitFor({ state: "visible" });
  const frame = page.frameLocator('iframe[title="Claude content"]');

  const responsiveTab = frame.locator('button[data-tab="responsive"]');
  await expect(responsiveTab).toBeVisible();
  await expect(responsiveTab).toBeEnabled();
  await responsiveTab.click();

  // Open the first modal
  const openModalBtn = frame.locator('button', { hasText: 'Open Modal' });
  await expect(openModalBtn).toBeVisible();
  await openModalBtn.click();

  // Wait for first modal to appear and interact within it
  const firstModal = frame.locator('[data-testid="show-nested"]');
  await expect(firstModal).toBeVisible();
  await firstModal.click();

  // Wait for nested modal to appear
  const nestedModal = frame.locator('div[data-testid="nested-modal-backdrop"]');
  //Ensure the nested modal is visible
  await expect(nestedModal).toBeVisible();


  const confirmBtn = nestedModal.locator('button', { hasText: 'Confirm' });
  await expect(confirmBtn).toBeVisible();
  await confirmBtn.click();

  // Verify both modals are closed
  await expect(firstModal).toHaveCount(0); // ensures outer modal closed
  await expect(nestedModal).toHaveCount(0); // ensures nested modal closed

  // Verify result shows "confirmed"
  const resultText = frame.locator('[data-testid="modal-result"]');
  await expect(resultText).toHaveText(/confirmed/);
});

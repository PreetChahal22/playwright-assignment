import { test, expect } from '@playwright/test';

test('delayed button flow', async ({ page }) => {
  await page.goto('https://claude.ai/public/artifacts/1e02a9a5-4f20-4f19-a7ba-6c3f16c6eab9', { waitUntil: 'domcontentloaded' });
  const frame = page.frameLocator('iframe[title="Claude content"]');
  await expect(
  frame.locator('button[data-tab="timing"]')
  ).toBeEnabled();
  await frame.getByTestId('start-process').click();
  const confirmButton = frame.getByTestId('confirm-button');
  await expect(confirmButton).toBeEnabled();
  await confirmButton.click();
  const successMessage = frame.getByTestId('success-message');
  await expect(successMessage).toBeVisible();
});

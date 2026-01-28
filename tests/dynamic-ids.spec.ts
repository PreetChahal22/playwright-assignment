import { test, expect } from '@playwright/test';

test('dynamic id handling', async ({ page }) => {
  await page.goto('https://claude.ai/public/artifacts/1e02a9a5-4f20-4f19-a7ba-6c3f16c6eab9', { waitUntil: 'domcontentloaded' });
  const iframeLocator = page.locator('iframe[title="Claude content"]');

  await iframeLocator.waitFor({ state: 'visible' });

  const frame = page.frameLocator('iframe[title="Claude content"]');

  const flakySelectorsTab = frame.locator('button[data-tab="selectors"]');
   await expect(flakySelectorsTab).toBeVisible();
   await expect(flakySelectorsTab).toBeEnabled();
   await flakySelectorsTab.click();

   await frame.locator('button[data-testid="regenerate-ids"]').click();
   await frame.locator('div[data-name="Beta"]').click();
   await expect(frame.locator('div[data-name="Beta"]')).toHaveClass(/bg-purple-900/);
});
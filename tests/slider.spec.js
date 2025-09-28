import { test, expect } from '@playwright/test';

test('Drag & Drop Slider - Move to 95', async ({ page }) => {
  await page.goto('/');
  await page.click('text=Drag & Drop Sliders');

  const slider = page.locator("input[type='range'][value='15']");
  const output = page.locator('#rangeSuccess');

  await slider.fill('95');
  await expect(output).toHaveText('95');
});

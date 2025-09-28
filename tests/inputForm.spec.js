import { test, expect } from '@playwright/test';

test('Input Form Submit - Validate errors and success', async ({ page }) => {
  await page.goto('/');
  await page.click('text=Input Form Submit');

  await page.click('button:has-text("Submit")');
  const nameInput = page.locator('#name');
  await expect(nameInput).toHaveJSProperty('validationMessage', 'Please fill out this field.');

  await nameInput.fill('John Doe');
  await page.fill('#inputEmail4', 'john@example.com');
  await page.fill('#inputPassword4', 'Password123!');
  await page.fill('#company', 'LambdaTest');
  await page.fill('#websitename', 'https://example.com');
  await page.selectOption('select[name="country"]', { label: 'United States' });
  await page.fill('#inputCity', 'New York');
  await page.fill('#inputAddress1', '123 Test Street');
  await page.fill('#inputAddress2', 'Apt 456');
  await page.fill('#inputState', 'NY');
  await page.fill('#inputZip', '10001');

  await page.click('button:has-text("Submit")');
  await expect(page.locator('.success-msg')).toHaveText(
    'Thanks for contacting us, we will get back to you shortly.'
  );
});

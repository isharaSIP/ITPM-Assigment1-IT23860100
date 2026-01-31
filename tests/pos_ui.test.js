import { test, expect } from '@playwright/test';

//testcase: Pos_UI_0001

test('Pos_UI_0001:Convert a short request phrase', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'man kadeeta yanavaa';
  const expectedSinhala ='මන් කඩේට යනවා';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill('');
  await inputField.pressSequentially(singlishInput, { delay: 50 });

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Pos_UI_0001 executed successfully');

});
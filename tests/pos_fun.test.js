import { test, expect } from '@playwright/test';

//testcase: Pos_Fun_0001

test('Pos_Fun_0001: Standard Greeting', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'aayuboovan!';
  const expectedSinhala = 'ආයුබෝවන්!';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill('');
  await inputField.pressSequentially(singlishInput, { delay: 50 });

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Pos_Fun_0001 executed successfully');

});

  //testcase : Pos_Fun_0002

  test('Pos_Fun_0002: Simple Request', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'oyaa mata kiyannako.';
  const expectedSinhala = 'ඔයා මට කියන්නකො.';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill('');
  await inputField.pressSequentially(singlishInput, { delay: 50 });

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Pos_Fun_0002 executed successfully');

});

  //testcase : Pos_Fun_0003

  test('Pos_Fun_0003: Polite Interrogative', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'oyaata kohomadha? hoDHin innavadha?';
  const expectedSinhala = 'ඔයාට කොහොමද? හොඳින් ඉන්නවද?';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill('');
  await inputField.pressSequentially(singlishInput, { delay: 50 });

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Pos_Fun_0003 executed successfully');

});

  //testcase : Pos_Fun_0004

  test('Pos_Fun_0004: Compound Sentence', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'api heta kandy yanavaa, ehenam oyaath enna apith ekka yanna.';
  const expectedSinhala = 'අපි හෙට kandy යනවා, එහෙනම් ඔයාත් එන්න අපිත් එක්ක යන්න.';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill('');
  await inputField.pressSequentially(singlishInput, { delay: 50 });

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Pos_Fun_0004 executed successfully');

});

  //testcase : Pos_Fun_0005

  test('Pos_Fun_0005: Complex Conditional', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'oyaa yanavaanam mamath ennam yanna';
  const expectedSinhala = 'ඔයා යනවානම් මමත් එන්නම් යන්න';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill('');
  await inputField.pressSequentially(singlishInput, { delay: 50 });

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Pos_Fun_0005 executed successfully');

});

  //testcase : Pos_Fun_0006

  test('Pos_Fun_0006: Mixed Tech Terms', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'Zoom eken thamaa paadama karanne';
  const expectedSinhala = 'Zoom එකෙන් තමා පාඩම කරන්නේ';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill('');
  await inputField.pressSequentially(singlishInput, { delay: 50 });

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Pos_Fun_0006 executed successfully');

});

  //testcase : Pos_Fun_0007

  test('Pos_Fun_0007: Past Tense Variation', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'mama iiye sellam karaa';
  const expectedSinhala = 'මම ඊයෙ සෙල්ලම් කරා';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill('');
  await inputField.pressSequentially(singlishInput, { delay: 50 });

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Pos_Fun_0007 executed successfully');

});

  //testcase : Pos_Fun_0008

  test('Pos_Fun_0008: Future Tense Variation', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'api labana sathiyee gamee yamu.';
  const expectedSinhala = 'අපි ලබන සතියේ ගමේ යමු.';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill('');
  await inputField.pressSequentially(singlishInput, { delay: 50 });

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Pos_Fun_0008 executed successfully');

});

  //testcase : Pos_Fun_0009

  test('Pos_Fun_0009: Plural Pronouns', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'oyaalaa hoDHindha?';
  const expectedSinhala = 'ඔයාලා හොඳින්ද?';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill('');
  await inputField.pressSequentially(singlishInput, { delay: 50 });

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Pos_Fun_0009 executed successfully');

});

  //testcase : Pos_Fun_0010

  test('Pos_Fun_0010: Negation Pattern', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'mamath eeka karanne kohomadha kiyalaa dhannee nae.';
  const expectedSinhala = 'මමත් ඒක කරන්නේ කොහොමද කියලා දන්නේ නැ.';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill('');
  await inputField.pressSequentially(singlishInput, { delay: 50 });

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Pos_Fun_0010 executed successfully');

});

  //testcase : Pos_Fun_0011

  test('Pos_Fun_0011: Currency Format', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'meeka Rs.2500 k venavaa';
  const expectedSinhala = 'මේක Rs.2500 ක් වෙනවා';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill('');
  await inputField.pressSequentially(singlishInput, { delay: 50 });

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Pos_Fun_0011 executed successfully');

});

  //testcase : Pos_Fun_0012

  test('Pos_Fun_0012: Place Names', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'api heta naendhalaa ekka Jaffna yanavaa.';
  const expectedSinhala = 'අපි හෙට නැන්දලා එක්ක Jaffna යනවා.';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill('');
  await inputField.pressSequentially(singlishInput, { delay: 50 });

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Pos_Fun_0012 executed successfully');

});

  //testcase : Pos_Fun_0013

  test('Pos_Fun_0013: Time and Units', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = '2.00 PM vedhdhi 1.5L vathura bonna.';
  const expectedSinhala = '2.00 PM වෙද්දි 1.5L වතුර බොන්න.';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill('');
  await inputField.pressSequentially(singlishInput, { delay: 50 });

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Pos_Fun_0013 executed successfully');

});

  //testcase : Pos_Fun_0014

  test('Pos_Fun_0014: Repeated Words', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'hari hari mama eeka karala dhennam.';
  const expectedSinhala = 'හරි හරි මම ඒක කරල දෙන්නම්.';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill('');
  await inputField.pressSequentially(singlishInput, { delay: 50 });

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Pos_Fun_0014 executed successfully');

});

  //testcase : Pos_Fun_0015

  test('Pos_Fun_0015: Informal Slang', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'adoo adoo eeka maru ae';
  const expectedSinhala = 'අඩෝ අඩෝ ඒක මරු ඇ';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill('');
  await inputField.pressSequentially(singlishInput, { delay: 50 });

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Pos_Fun_0015 executed successfully');

});

  //testcase : Pos_Fun_0016

  test('Pos_Fun_0016: Long Paragraph', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'koLaBA naalandha vidhYAalayee sidhDhiya sambanDhayen adhaala guruvarun dhedhenaagen satahanak labaagath bava aDhYAapana amaathYAaQQshayee leekam niveedhanayak nikuth karamin pavasaa sitii.';
  const expectedSinhala = 'කොළඹ නාලන්ද විද්‍යාලයේ සිද්ධිය සම්බන්ධයෙන් අදාල ගුරුවරුන් දෙදෙනාගෙන් සටහනක් ලබාගත් බව අධ්‍යාපන අමාත්‍යාංශයේ ලේකම් නිවේදනයක් නිකුත් කරමින් පවසා සිටී.';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill('');
  await inputField.pressSequentially(singlishInput, { delay: 50 });

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Pos_Fun_0016 executed successfully');

});

  //testcase : Pos_Fun_0017

  test('Pos_Fun_0017: Mixed Technical', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'Details tika Email karannako';
  const expectedSinhala = 'Details ටික Email කරන්නකො';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill('');
  await inputField.pressSequentially(singlishInput, { delay: 50 });

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Pos_Fun_0017 executed successfully');

});

  //testcase : Pos_Fun_0018

  test('Pos_Fun_0018: Multiple Spaces', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'mama     vaedata     yanavaa';
  const expectedSinhala = 'මම     වැඩට     යනවා';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill('');
  await inputField.pressSequentially(singlishInput, { delay: 50 });

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Pos_Fun_0018 executed successfully');

});

  //testcase : Pos_Fun_0019

  test('Pos_Fun_0019: Response Phrasing', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'ov oyaa eeka karala thiyenavaa hari.';
  const expectedSinhala = 'ඔව් ඔයා ඒක කරල තියෙනවා හරි.';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill('');
  await inputField.pressSequentially(singlishInput, { delay: 50 });

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Pos_Fun_0019 executed successfully');

});

  //testcase : Pos_Fun_0020

  test('Pos_Fun_0020: singular/plural usage and pronoun variations', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'mama adha cricket gahanna yanavaa haebaeyi tikak parakku veyi mokadha mata university project ekee vaeda godak thiyenavaa karanna.';
  const expectedSinhala = 'මම අද cricket ගහන්න යනවා හැබැයි ටිකක් පරක්කු වෙයි මොකද මට university project එකේ වැඩ ගොඩක් තියෙනවා කරන්න.';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill('');
  await inputField.pressSequentially(singlishInput, { delay: 50 });

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Pos_Fun_0020 executed successfully');

});

  //testcase : Pos_Fun_0021

  test('Pos_Fun_0021: Negative forms', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'api heta sellam karanna yanne nae.';
  const expectedSinhala = 'අපි හෙට සෙල්ලම් කරන්න යන්නෙ නැ.';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill('');
  await inputField.pressSequentially(singlishInput, { delay: 50 });

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Pos_Fun_0021 executed successfully');

});

  //testcase : Pos_Fun_0022

  test('Pos_Fun_0022: Day-to-day expression', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'ee film eka balalaa mata maara bayak hithunee.';
  const expectedSinhala = 'ඒ film එක බලලා මට මාර බයක් හිතුනේ.';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill('');
  await inputField.pressSequentially(singlishInput, { delay: 50 });

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Pos_Fun_0022 executed successfully');

});

  //testcase : Pos_Fun_0023

  test('Pos_Fun_0023: Present Tense', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'mama dhaen assignment eka karanavaa.';
  const expectedSinhala = 'මම දැන් assignment එක කරනවා.';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill('');
  await inputField.pressSequentially(singlishInput, { delay: 50 });

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Pos_Fun_0023 executed successfully');

});

  //testcase : Pos_Fun_0024

  test('Pos_Fun_0024: Request form with politeness', async ({ page }) => {

  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });

  const singlishInput = 'karuNaakaralaa ooka mata puluvan ikmanata karalaa dhenna.';
  const expectedSinhala = 'කරුණාකරලා ඕක මට පුලුවන් ඉක්මනට කරලා දෙන්න.';

  const inputField = page.locator('[placeholder="Input Your Singlish Text Here."]');
  await expect(inputField).toBeVisible();

  await inputField.fill('');
  await inputField.pressSequentially(singlishInput, { delay: 50 });

  const outputField = page.locator('text=Sinhala').locator('..').locator('div').nth(1);

  await expect(outputField).toContainText(expectedSinhala, { timeout: 5000 });

  console.log('Test Pos_Fun_0024 executed successfully');

});



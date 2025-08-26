import { test, expect } from '@playwright/test';

test('fill practice form on demoqa', async ({ page }) => {
  // שלב 1 - פתיחת האתר
  await page.goto('https://demoqa.com/automation-practice-form');

  // הסרת פרסומת שמפריעה לטפסים
  await page.evaluate(() => {
    const ad = document.querySelector('#fixedban');
    if (ad) ad.remove();
  });

  // שלב 2 - מילוי טופס
  await page.getByPlaceholder('First Name').fill('Oren');
  await page.getByPlaceholder('Last Name').fill('Wohl');
  await page.getByPlaceholder('name@example.com').fill('Oren@example.com');

  // בחירת מגדר - לפי טקסט
  await page.getByLabel('Male').click();

  // טלפון
  await page.locator('#userNumber').fill('0501234567');

  // נושא לימודים (autocomplete)
  await page.locator('#subjectsInput').fill('Maths');
  await page.keyboard.press('Enter');

  // בחירת תחביב
  await page.getByLabel('Reading').click();

  // העלאת קובץ פיקטיבי
  await page.setInputFiles('#uploadPicture', {
    name: 'testfile.txt',
    mimeType: 'text/plain',
    buffer: Buffer.from('Hello from Playwright!'),
  });

  // כתובת
  await page.locator('#currentAddress').fill('Tel Aviv, Israel');

  // State
  await page.locator('#state').click();
  await page.locator('div[id^=react-select][id*=option]').getByText('NCR').click();

  // City
  await page.locator('#city').click();
  await page.locator('div[id^=react-select][id*=option]').getByText('Delhi').click();

  // Submit
  await page.locator('#submit').click();

  // אימות: כותרת ההודעה
  await expect(page.locator('#example-modal-sizes-title-lg')).toHaveText('Thanks for submitting the form');

  // סגירה
  await page.locator('#closeLargeModal').click();
});
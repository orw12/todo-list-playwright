const { test, expect, chromium } = require('@playwright/test');

test.describe('locators Examples', () => {
  let page,context,browser

  test.beforeAll(async () => {
    browser = await chromium.launch({channel:"chrome"})
    context = await browser.newContext();
    page = await context.newPage();
    await page.goto('https://atidcollege.co.il/Xamples/bmi/');
  })

  test.afterAll(async () => {
    await context.close()
    await page.close()
  })

  test('Test Bmi Locators', async () => {
   await page.locator("[id = 'weight']").type("100")
   await page.locator("[id = 'hight']").type("170")
   await page.locator("[id='calculate_data']").click()

  });

})

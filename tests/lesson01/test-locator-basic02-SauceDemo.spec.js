const { test, expect, chromium } = require('@playwright/test');

test.describe('Locators Examples', () => {
  let page,context,browser

  test.beforeAll(async () => {
    browser = await chromium.launch({channel:"chrome"})
    context = await browser.newContext();
    page = await context.newPage();
    await page.goto('https://www.saucedemo.com/');
  })

  test.afterAll(async () => {
    await context.close()
    await page.close()
  })

  test('Test Bmi Locators', async () => {
   await page.locator("[name = 'user-name']").type("standard_user")
   await page.locator("[name = 'password']").type("secret_sauce")
   await page.locator("[id='login-button']").click()

  });

})

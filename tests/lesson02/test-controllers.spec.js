const { test, expect, chromium } = require('@playwright/test');

test.describe('Controllers Examples', () => {
  let page,context,browser

  test.beforeAll(async () => {
    browser = await chromium.launch({channel:"chrome"})
    context = await browser.newContext();
    page = await context.newPage();
    await page.goto('https://atidcollege.co.il/Xamples/atid-form/');
  })

  test.afterAll(async () => {
    await context.close()
    await page.close()
    
  })

  test('Test Atid Form', async () => {
    //Login Flow:
    await page.locator("[id='username']").fill("atidUser")      
    await page.locator("[id='password']").fill("atidPass")
    await page.locator("//button[@type='submit']").click()                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              

    //Fill Form:
    await page.locator("[name='name']").fill("Saed")
    await page.locator("[id='lastName']").fill("Jaber")
    const countrySelector = "[id='country']"
    await page.selectOption(countrySelector,{value:"israel"})
    await page.locator("text = Submit").click()

  });

})
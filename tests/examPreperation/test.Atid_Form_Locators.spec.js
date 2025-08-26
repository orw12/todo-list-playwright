const { test,expect,chromium } = require('@playwright/test');

test.describe ('atid form', () => {
  let page,context,browser

  test.beforeAll(async () => {
    browser = await chromium.launch({channel:"chrome", slowMo:1000})
    context = await browser.newContext();
    page = await context.newPage();
    await page.goto('https://atidcollege.co.il/Xamples/atid-form/home.html');
  })

  test.afterAll(async () => {
    await context.close()
    await page.close()
  })

   test("Test- Login",async()=>{
    await page.locator("[id = 'name']").type("Oren");
    await page.locator("[id = 'lastName']").type("Wohl");
    const country_selector = "[id = 'country']"
    await page.selectOption(country_selector, {label:"Israel"})
    await page.locator("[type = 'submit']").click()
    
 })

});


const { test,expect,chromium } = require('@playwright/test');


test.describe ('switch and navigation', () => {
  let page,context,browser

  test.beforeAll(async () => {
    browser = await chromium.launch({channel:"chrome", slowMo:750})
    context = await browser.newContext();
    page = await context.newPage();
    await page.goto('https://atidcollege.co.il/Xamples/ex_switch_navigation.html');
  })

  test.afterAll(async () => {
    await context.close()
    await page.close()
  })

//   =================Handling Alert====================

  test('Verify Alert', async () => {
    page.once('dialog', async (dialog) => {
        console.log("Alert text is: " + dialog.message())
        await dialog.accept();
   });
    await page.locator("[id='btnAlert']").click()
    let output = "This is my alert"

 
  });

//   ===================Handling Prompt==================






});


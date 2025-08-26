const { test,expect,chromium } = require('@playwright/test');

const userName = "Selenium";
const password = "Webdriver";
const occupation = "QA";
const age = "43";
const location = "Tel Aviv";
const expectedButtonText = "Click Me";

test.describe ('Verifications & Asserts', () => {
  let page,context,browser

  test.beforeAll(async () => {
    browser = await chromium.launch({channel:"chrome",slowMo:750})
    context = await browser.newContext();
    page = await context.newPage();
    await page.goto('https://atidcollege.co.il/Xamples/webdriveradvance.html');
  })

  test.afterAll(async () => {
    await context.close()
    await page.close()
  })

  test('Test login page', async () => {
    

    await page.locator("[id = 'username2']").type(userName);
    await page.locator("[id = 'password2']").type(password);
    await page.locator("[id='submit']").click();

    let actualPageTitle = await page.locator("[id = 'title']").textContent();
    console.log(actualPageTitle);

    await page.locator("[id = 'occupation']").type(occupation);
    await page.locator("[id = 'age']").type(age);
    await page.locator("[id = 'location']").type(location);

    let actualButtonText = await page.locator("[type = 'button']").textContent();
    console.log(actualButtonText);
    expect(actualButtonText).toEqual(expectedButtonText);
  

  })
 
});

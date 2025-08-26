const { test, expect, chromium } = require('@playwright/test');
const { SauceLoginPage } = require('./sauce_login_page');
const { SauceProductsPage } = require('./sauce_products_page');

test.describe.serial('Sauce Demo - Tests Via Page Objects', () => {
    let page,context, loginPage, productsPage

  test.beforeAll(async ({ browser }) => {
    browser = await chromium.launch({channel:"chrome", slowMo:1000})
    context = await browser.newContext();
    page = await context.newPage();
    await page.goto('https://www.saucedemo.com');

    //Page Objects - init
    loginPage = new SauceLoginPage(page)
    productsPage = new SauceProductsPage(page)
  
  //Sign in
    await loginPage.signIn("standard_user","secret_sauce")

})

  test.afterAll(async () => {
    await context.close()
    await page.close()
  })

 test("Test- Verify Sauce Demo Login",async()=>{
    let header = await productsPage.getHomeHeader()
    expect(header).toEqual("Products")
 })

 test("Test - Verify Total Products",async()=>{
    let total = await productsPage.getProductsTotal()
    expect(total).toEqual(6)

 })


})
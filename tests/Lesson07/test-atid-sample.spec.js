const { test, expect, chromium } = require('@playwright/test');

const {AtidSamplePage} = require('./atid-sample-page');

test.describe.serial('Atid Sample ', () => {

    let page,context,atidSample

    const first_name = "Saed"

    const last_name = "Jaber"

    const country = "Israel"



  test.beforeAll(async ({ browser }) => {

    browser = await chromium.launch({channel:"chrome", slowMo:1000})

    context = await browser.newContext();

    page = await context.newPage();

    await page.goto('https://atidcollege.co.il/Xamples/atid-form/home.html');



    atidSample = new AtidSamplePage(page)

    

})



  test.afterAll(async () => {

    await context.close()

    await page.close()

  })



 test("Test- atid sample",async()=>{

   await atidSample.fillForm(first_name,last_name,country)

   

   

   await atidSample.submitForm()

   const message =  await atidSample.get_message()

   await expect(message).toEqual(`Hello, ${first_name} ${last_name}! You are from ${country}.`)

})





})
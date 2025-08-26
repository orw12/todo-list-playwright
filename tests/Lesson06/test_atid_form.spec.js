const { test, expect, chromium } = require('@playwright/test');
const { AtidForm } = require('./atid_form');

test.describe.serial('Atid Form ', () => {
    let page,context,atidForm

  test.beforeAll(async ({ browser }) => {
    browser = await chromium.launch({channel:"chrome", slowMo:1000})
    context = await browser.newContext();
    page = await context.newPage();
    await page.goto('https://atidcollege.co.il/Xamples/ex_frames_practice.html');

    //Init Page Objects
    atidForm = new AtidForm(page)
})

  test.afterAll(async () => {
    await context.close()
    await page.close()
    
  })

 test("Test- Verify Popup",async()=>{
    const first_name = "Oren"
    const last_name = "Wohl"
    const coupon = await atidForm.getCoupon()

    
    await atidForm.fillForm(first_name,last_name,coupon)
    
      //Handle Popup
    page.once("dialog",async(dialog)=>{
        console.log("Alert Text: "+dialog.message())
        await expect(dialog.message()).toEqual(`${first_name} ${last_name} ${coupon}`)
        await dialog.accept()
    })
    await atidForm.submitForm()

})


})
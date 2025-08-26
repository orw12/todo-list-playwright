const { test, expect, chromium } = require('@playwright/test');

const {VacationFormPage} = require('./vacation-form-page');

test.describe.serial('Vacation form ', () => {

    let page,context,vacationForm


    const first_name = "Oren"

    const last_name = "Wohl"

    const destinationType = "beach"

    

  

  test.beforeAll(async ({ browser }) => {

    browser = await chromium.launch({channel:"chrome", slowMo:1000})

    context = await browser.newContext();

    page = await context.newPage();

    await page.goto('https://atidcollege.co.il/Xamples/practice-exam.html');



    vacationForm = new VacationFormPage(page)

    

})



  test.afterAll(async () => {

    await context.close()

    await page.close()

  })



 test("Test- vacation form",async()=>{

   await vacationForm.fillForm(first_name,last_name,destinationType)

   await vacationForm.submitForm()

   const message =  await vacationForm.get_message()

   await expect(message).toEqual(`Enjoy your vacation, ${first_name} ${last_name}!`)

   let actualColor = await vacationForm.getColor()
   
   expect(actualColor).toContain("green");







})





})
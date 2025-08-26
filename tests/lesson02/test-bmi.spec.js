                const { test, expect, chromium } = require('@playwright/test');

                const myWeight = "100"
                const myHeight = "170";
                const expectedBmiValue = "35"

                test.describe('Locators Examples', () => {
                  let page,context,browser

                 


                  test.beforeAll(async () => {
                    browser = await chromium.launch({channel:"chrome", slowMo:1000})
                    context = await browser.newContext();
                    page = await context.newPage();
                    await page.goto('https://atidcollege.co.il/Xamples/bmi/');
                  })

                  test.afterAll(async () => {
                    await context.close()
                    await page.close()
                  })

                  test('Test Bmi Locators', async () => {
                  await page.locator("[id = 'weight']").type(myWeight)
                  await page.locator("[id = 'hight']").type(myHeight)
                  await page.locator("[id='calculate_data']").click()

                  //Option 1 - Store the value inside a variable(String) and then verify it
                  let actualBmi = await page.locator("[id='bmi_result']").inputValue()
                  expect(actualBmi).toEqual(expectedBmiValue)

                  //Option 2 - Do not store inside a variable, use expect inputValue
                  await expect(await page.locator("[id='bmi_result']")).toHaveValue(expectedBmiValue)


                  });
    
                })

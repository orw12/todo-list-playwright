const { test, expect, chromium } = require('@playwright/test');

const expectedStartingPrice = "$7.50"
const expectedPriceWithDelivery = "$10.50"
const firstName = "Oren"
const secondName = "Wohl"

test.describe('Pizza Test - Switch & Navigtion', () => {
let page,context,browser

test.beforeAll(async () => {
browser = await chromium.launch({channel:"chrome",slowMo:750})
context = await browser.newContext();
page = await context.newPage();
await page.goto('https://atidcollege.co.il/Xamples/pizza/');
})

test.afterAll(async () => {
await context.close()
await page.close()
})

test('Starting pizza price', async () => {  
const actualStartingPrice = await page.locator('span[class ="ginput_total ginput_total_5"]').innerText();
await expect(expectedStartingPrice).toEqual(actualStartingPrice);
});

test('Price with delivery', async () => {
await page.selectOption('#input_5_21', {index: 1 });
const actualPriceWithDelivery = await page.locator('span[class ="ginput_total ginput_total_5"]').innerText();
await expect(expectedPriceWithDelivery).toEqual(actualPriceWithDelivery);
});

test('Filling order details and popup text validation', async () => {
await page.locator('#input_5_22_3').fill(firstName);
await page.locator('#input_5_22_6').fill(secondName);
const ifrm = await page.frameLocator('iframe[src="coupon.html"]');
const coupon = await ifrm.locator('#coupon_Number').innerText();
await page.locator('#input_5_20').fill(coupon);
let popupText = "";
page.once('dialog', async (dialog) =>{
popupText = dialog.message();
await dialog.accept();
})

await page.locator('#gform_submit_button_5').click();
const expectedPopupText = `${firstName} ${secondName} ${coupon}`
await expect(popupText).toEqual(expectedPopupText)
});
})
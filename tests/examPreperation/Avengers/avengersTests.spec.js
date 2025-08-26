const { test, expect, chromium } = require('@playwright/test');
const { AvengersPage } = require('./avengersPage');
const { CaptainAmericaLoginPage } = require('./captainAmericaLoginPage');
const { MoviePage } = require('./moviePage');

test.describe.serial('Avengers', () => {
    let page,context,avengersPage,captainAmericaLoginPage,moviePage
    const userName = "captainamerica"
    const password = "captainamericarocks"
    let expectedMovieName = "Captain America: The First Avenger"
    let expectedMovieGrade = 6.9
  test.beforeAll(async ({ browser }) => {
    browser = await chromium.launch({channel:"chrome", slowMo:1000})
    context = await browser.newContext();
    page = await context.newPage();
    await page.goto('https://atidcollege.co.il/workshops/avengers/exercise/');

    //Page Objects - init
    avengersPage = new AvengersPage(page);
    captainAmericaLoginPage = new CaptainAmericaLoginPage(page);
    moviePage = new MoviePage(page);
})

  test.afterAll(async () => {
    await context.close()
    await page.close()
  })

 test("Avengers page",async()=>{
await avengersPage.checkIfAvengerIsVisible();
await avengersPage.goToLoginPage();
 })

test("Login page",async()=>{
await captainAmericaLoginPage.doLogin(userName,password);
await moviePage.checkMovieName(expectedMovieName)
 })

 test("Chech movie grade",async()=>{
await moviePage.checkMovieGrade(expectedMovieGrade);
 })

})
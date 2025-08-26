const { expect } = require('@playwright/test');

exports.AvengersPage = class AvengersPage{
constructor(page){
    this.page=page;
    this.captainAmericaIcon = page.locator("#captain_america");
}
async goToLoginPage(){
        await this.captainAmericaIcon.click();
    }
    async checkIfAvengerIsVisible(){
        await expect (this.captainAmericaIcon).toBeVisible();
        console.log("Captain America is visible")
    }
}


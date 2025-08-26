exports.SauceLoginPage = class SauceLoginPage{

    constructor(page){
        this.page = page
        
        //Elements
        this.userNameField = page.locator("[data-test='username']")
        this.passwordField = page.locator("[data-test='password']")
        this.submitButton = page.locator("[data-test='login-button']")
    }

    //Methods
    async signIn(userName,password){
        await this.userNameField.fill(userName)
        await this.passwordField.fill(password)
        await this.submitButton.click()
    }



}
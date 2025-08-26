exports.CaptainAmericaLoginPage = class CaptainAmericaLoginPage{
constructor(page){
    this.page=page;
    this.userNameField = page.locator("#username");
    this.passwordField = page.locator("#password");
    this.loginButton = page.locator("#submit");
   
}
async doLogin(userName,password){
        await this.userNameField.fill(userName)
        await this.passwordField.fill(password)
        await this.loginButton.click();
    }
}

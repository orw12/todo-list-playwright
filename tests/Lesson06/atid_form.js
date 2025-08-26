exports.AtidForm = class AtidForm{
    constructor(page){
        this.page = page

        //Elements
        this.frame = this.page.frameLocator("[id='frame_a']")
        this.firstNameField =this.frame.locator("[id='first_name']") 
        this.lastNameField = this.frame.locator("[id='last_name']")
        this.couponField = this.frame.locator("[id='coupon']")
        this.submitButton = this.frame.locator("button[onclick='showAlert()']")
        this.generateButton = this.page.locator("[id='button1']")
        this.couponElement = this.page.locator("[id='message-box']")
    }

    async getCoupon(){
        await this.generateButton.click()
        const couponText = await this.couponElement.innerText()
        const couponOnly = couponText.replace("Your coupon code is: ", "")
        console.log(couponOnly)
        return couponOnly
    }


    async fillForm(firstName,lastName,coupon){
            await this.firstNameField.fill(firstName)
            await this.lastNameField.fill(lastName)
            await this.couponField.fill(coupon)
    }

    async submitForm(){
       await this.submitButton.click()
    }




}
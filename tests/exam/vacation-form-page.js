

exports.VacationFormPage = class VacationFormPage{

    constructor(page){

        this.page = page

        this.get_first_name_field = this.page.locator ("input[id='not-random']")

        this.get_last_name_field = this.page.locator ("(//div[@class='form-group'])[2]/input")

        this.destination_selector = "[id='destinationType']"

        this.get_submit_button = this.page.locator ("[type='submit']")

        this.get_message_element = this.page.locator("div[id='successMessage'] h3")


    }




        async fillForm(first_name,last_name,destinationType){

        await this.get_first_name_field.type(first_name)

        await this.get_last_name_field.fill(last_name)

        await this.page.selectOption(this.destination_selector,{value:"beach"})

       

    }


    async submitForm(){

    await this.get_submit_button.click()

    }


    async get_message(){

    const message = await this.get_message_element.innerText()

    console.log(message)

    return message

    }


    async getColor(){

    const actualColor = await this.page.locator("[id='successMessage']").getAttribute("style");

    console.log(actualColor)

    return actualColor


    }



}
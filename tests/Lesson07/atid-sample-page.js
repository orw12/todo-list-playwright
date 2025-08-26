

exports.AtidSamplePage = class AtidSamplePage{

    constructor(page){

        this.page = page



        this.get_name_field = this.page.locator("[id='name']")

        this.get_last_name_filed = this.page.locator("[id='lastName']")

        this.country_selector = "[id='country']"

        this.get_submit_button = this.page.locator("[type='submit']")

        this.get_message_element = this.page.locator("[id='message-area']")

    }







    async fillForm(name,last_name,country){

        await this.get_name_field.type(name)

        await this.get_last_name_filed.fill(last_name)

        await this.page.selectOption(this.country_selector,{label:country})

    }



    async submitForm(){

        await this.get_submit_button.click()

    }

    async get_message(){

        const message = await this.get_message_element.innerText()

        console.log(message)

        return message

    }



}
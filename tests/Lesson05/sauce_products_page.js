const { text } = require("stream/consumers")

exports.SauceProductsPage = class SauceProductsPage{

    constructor(page){
        this.page = page
        
        //Elements
        this.headerElement = page.locator("[class='title']")
        this.productsElements = page.locator("[class*='inventory_item_name']")
    }

    //Methods
    async getHomeHeader(){
        const text = await this.headerElement.innerText()
        console.log("\nHeader: "+text)
        return text
     }

async getProductsTotal() {
    const items = await this.productsElements.all();

    for (let i = 0; i < items.length; i++) {
        const text = await items[i].innerText();
        console.log(`Item ${i + 1}: ${text}`);
    }

    return items.length;
}



}
import { Page } from "@playwright/test";

export class SauceDemoLoginPage {

    constructor(public page: Page) {

    }
    async enterUserName(uname: string) {
        await this.page.getByPlaceholder("Username").fill(uname)
    }

    async enterPassword(pwd: string){
        await this.page.getByPlaceholder("Password").fill(pwd)
    }

    async clickLoginButton(){
        await this.page.locator('xpath=//input[@id="login-button"]').click()
    }

    async getErrorMessage(){
       return await this.page.locator('xpath=//h3[text()="Epic sadface: Username and password do not match any user in this service"]').textContent();
    }
}
import { SauceDemoLoginPage } from "../pages/sauceDemoLoginPage"
import { SauceDemoProductsPage } from "../pages/saceDemoProductsPage";
import { test, expect } from "@playwright/test"
import logindata from "../testData/loginData.json"
import configData from "../testconfig/config.json"

test("verify_SauceDemo_Login", async ({ page }) => {
    const login = new SauceDemoLoginPage(page)
    const products = new SauceDemoProductsPage(page)

    await page.goto(configData.baseUrl)
    await login.enterUserName(logindata.username)
    await login.enterPassword(logindata.password)
    await login.clickLoginButton()
    expect(await products.getTitle()).toContain("Products")
})
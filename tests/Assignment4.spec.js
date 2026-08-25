import {test,expect} from '@playwright/test'

test("01 Dropdown Vallidation", async({page}) =>{
    await page.goto("file:///C:/Users/Admin/OneDrive/Desktop/Playwright/PW_Dropdown_Practice.html")
    const dropdowns = page.locator("#environment") 
    await dropdowns.selectOption("qa")
    await expect(dropdowns).toBeVisible()
    await page.waitForTimeout(3000)
})

test("02 multiple Dropdown Vallidation", async({page}) => {
    await page.goto("file:///C:/Users/Admin/OneDrive/Desktop/Playwright/PW_Dropdown_Practice.html")
    const dropdowns = page.locator("#environment option").allTextContents //option is important very important 2 locators
    console.log(dropdowns) 
} )

test("03 mult Dropdown Vallidation", async({page}) => {
    await page.goto("file:///C:/Users/Admin/OneDrive/Desktop/Playwright/PW_Dropdown_Practice.html")
    const dropdowns = page.locator("#browser")
    await dropdowns.selectOption({value:"chrome"})
    await dropdowns.selectOption({index:3})
    await dropdowns.selectOption({label:"Vivaldi"})
    await expect(dropdowns).toContainText("Vivaldi")
})

test("04 selected Dropdown Vallidation", async({page}) => {
    await page.goto("file:///C:/Users/Admin/OneDrive/Desktop/Playwright/PW_Dropdown_Practice.html")
    const dropdowns = page.locator("#country")
    await dropdowns.selectOption({index:2})
    await expect(dropdowns).toHaveValue("uk")

})

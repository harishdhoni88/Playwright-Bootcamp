import {test,expect} from 'playwright/test'

test("01 Checkbox Vallidation", async ({page}) => {
    await page.goto("file:///C:/Users/Admin/OneDrive/Desktop/Playwright/Checkbox_Radio_Practice.html")
    const CheckValid = page.getByRole("checkbox",{name:" I agree to the Terms & Conditions"})
    await CheckValid.check()
    await expect(CheckValid).toBeChecked()    
})

test("02 Checkbox Vallidation", async ({page}) => {
    await page.goto("file:///C:/Users/Admin/OneDrive/Desktop/Playwright/Checkbox_Radio_Practice.html")
    const CheckValid1 = page.getByRole("checkbox",{name:"Enable notifications"})
    await expect(CheckValid1).toBeChecked()
    await CheckValid1.uncheck()
    await expect(CheckValid1).not.toBeChecked()
    
})

test("03 Multiple Checkbox Vallidation", async ({page}) => {
    await page.goto("file:///C:/Users/Admin/OneDrive/Desktop/Playwright/Checkbox_Radio_Practice.html")
    const CheckValid01 = page.getByRole("checkbox",{name:"JavaScript"})
    await CheckValid01.check()
    await expect(CheckValid01).toBeChecked()

    await page.waitForTimeout(5000)
    const CheckValid2 = page.getByRole("checkbox",{name:"TypeScript"})
    await CheckValid2.check()
    await expect(CheckValid2).toBeChecked()
    
})

test("04 Radio Vallidation", async ({page}) => {
    await page.goto("file:///C:/Users/Admin/OneDrive/Desktop/Playwright/Checkbox_Radio_Practice.html")
    const CheckValid01 = page.getByRole("radio",{name:" Development"})
    await CheckValid01.check()
    await expect(CheckValid01).toBeChecked()
    await page.waitForTimeout(5000)
})

test("05 Radio Vallidation", async ({page}) => {
    await page.goto("file:///C:/Users/Admin/OneDrive/Desktop/Playwright/Checkbox_Radio_Practice.html")
    const CheckValid01 = page.getByRole("radio",{name:"Firefox"})
    await CheckValid01.check()
    await expect(CheckValid01).toBeChecked()
   
    const CheckValid02 = page.getByRole("radio",{name:"Edge"})
    await CheckValid02.check()
    await expect(CheckValid02).toBeChecked()

})

test("06 Radio and checkbox Vallidation", async ({page}) => {
    await page.goto("file:///C:/Users/Admin/OneDrive/Desktop/Playwright/Checkbox_Radio_Practice.html")
    const CheckValid01 = page.getByRole("radio",{name:"Pro Plan"})
    await CheckValid01.check()
    await expect(CheckValid01).toBeChecked()
    
    const CheckValid02 = page.getByRole("checkbox",{name:"Receive SMS updates"})
    await CheckValid02.check()
    await expect(CheckValid02).toBeChecked()

})
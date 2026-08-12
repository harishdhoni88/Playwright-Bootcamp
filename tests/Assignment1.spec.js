import { test, expect } from '@playwright/test';

test.skip("click on Addtocart", async ({page}) => {
   
    await page.goto("file:///C:/Users/Admin/OneDrive/Desktop/Playwright/locatorPracticewebsite.html")
    await page
            .locator(".product-card")
            .filter({hasText:"iPhone 15"})
            .getByRole("button",{name:"Add to cart"})
            .click()  
})

test.skip("click on wishlist", async ({page}) => {
   
    await page.goto("file:///C:/Users/Admin/OneDrive/Desktop/Playwright/locatorPracticewebsite.html")
    await page
            .locator(".product-card")
            .filter({hasText:"Samsung Galaxy S24"})
            .getByRole("button",{name:"♡"})
            .click()  

})  

test("click on remove", async ({page}) => {
   
    await page.goto("file:///C:/Users/Admin/OneDrive/Desktop/Playwright/locatorPracticewebsite.html")
    await page
            .locator(".cart-item")
            .filter({hasText:"MacBook Air M3"})
            .getByRole("button",{name:"Remove"})
            .click()  
})  

test("click on track order", async ({page}) => {
   
    await page.goto("file:///C:/Users/Admin/OneDrive/Desktop/Playwright/locatorPracticewebsite.html")
    await page
            .locator(".order")
            .filter({hasText:" Sony WH-1000XM5"})
            .getByRole("button",{name:"Track Order"})
            .click()  
})  

test.skip("click on Addtocart", async ({page}) => {
   
    await page.goto("file:///C:/Users/Admin/OneDrive/Desktop/Playwright/locatorPracticewebsite.html")
    await page
            .locator(".product-card")
            .filter({hasText:"Sony WH-1000XM5"})
            .getByRole("button",{name:"Add to cart"})
            .click() 

})    

test.skip("Find the product card using has", async ({page}) => {
   
    await page.goto("file:///C:/Users/Admin/OneDrive/Desktop/Playwright/locatorPracticewebsite.html")
    await page
            .locator(".product-card")
            .filter({
            has : page.getByRole({"heading":{name:"iphone15"}})
            .getByRole("button",{name:"Add to cart"})   
            })
            .click()  
})

test("select remove", async ({page}) => {
   
    await page.goto("file:///C:/Users/Admin/OneDrive/Desktop/Playwright/locatorPracticewebsite.html")
    await page
            .locator(".cart-item")
            .filter({
                has: page.getByRole({"heading":{name:"Samsung Galaxy S24"}})
            .getByRole("button",{name:"Remove"})    
                      })
            .click()
})

test("shipped and click on trackorder", async ({page}) => {  //need to understand n do full
   
    await page.goto("file:///C:/Users/Admin/OneDrive/Desktop/Playwright/locatorPracticewebsite.html")
    await page
            .locator(".cart-item")
            .filter({
                has: page.getByRole({"heading":{name:"Samsung Galaxy S24"}})
            .getByRole("button",{name:"Remove"})    
                      })
            .click()
})

test("20% off and click addtocart", async ({page}) => {
   
    await page.goto("file:///C:/Users/Admin/OneDrive/Desktop/Playwright/locatorPracticewebsite.html")
    await page
            .locator("product-card")
            .filter({
                has: page.getByText("20% OFF")
            .getByRole("button",{name:"Add to cart"})    
                    })
            .click()
})
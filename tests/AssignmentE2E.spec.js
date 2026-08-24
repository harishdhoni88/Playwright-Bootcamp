import { test, expect } from '@playwright/test';

test("TC01 - Verify Home Page Elements",async ({page})  => {
    await page.goto("https://demowebshop.tricentis.com/?utm_source=chatgpt.com")
    const Registerlink =  page.getByRole('link',{name:'Register'})
    await expect(Registerlink).toHaveText("Register")

    const Loginlink =  page.getByRole('link',{name:'Log in'})
    await expect(Loginlink).toHaveText("Log in")
    
    const Shoppingcart =  page.locator('.cart-label').first() // any other way than first..???
    await expect(Shoppingcart).toBeVisible()
    
    const Wishlist = page.getByText('Wishlist').first()
    await expect(Wishlist).toBeVisible()
    
    const Welcometext = page.locator('.topic-html-content')
    await expect(Welcometext).toContainText("Welcome to our store")  //page cant be used..?
    
    const Categories = page.locator(".listbox").first()
    await expect(Categories).toContainText("Books","Computers","Electronics","Apparel & Shoes")

})

test("TC02 — Search for a Product",async ({page})  => {
     await page.goto("https://demowebshop.tricentis.com/?utm_source=chatgpt.com")
     await page.locator("#small-searchterms").first().fill("Laptop")
     await page.getByRole('button',{name:'Search'}).press("Enter")
     const headingSearch = page.getByRole('heading',{name:"Search"})
     await expect(headingSearch).toBeVisible()
     
     const atleastoneitem = page.locator('.item-box')
     await expect(atleastoneitem).toHaveCount(1) // tobeGreaterThan..??

     const searchbox = page.locator('#Q')
     await expect(searchbox).toHaveValue("Laptop")
     
})

test("TC03 — Add Product to Cart", async({page}) => {
    await page.goto("https://demowebshop.tricentis.com/?utm_source=chatgpt.com")
    await page.locator("#small-searchterms").first().fill("Laptop")
    await page.getByRole('button',{name:'Search'}).press("Enter") 
    await page.locator(".product-item").click()
    const Productname = page.getByRole('heading',{name:"14.1-inch Laptop"})
    await expect(Productname).toBeVisible()

    const Price = page.getByText("1590.00")
    await expect(Price).toHaveText("1590.00")

    await page.getByRole('button',{name:"Add to cart"}).click()

    const cartcount = page.locator(".cart-qty").first()
    await expect(cartcount).toHaveCount(1)

    await page.locator(".cart-label").first().click()

    const CartProductName = page.getByRole("link",{name:"14.1-inch Laptop"}) 
    await expect(CartProductName).toHaveText("14.1-inch Laptop")
    await page.waitForTimeout(4000)
})

test("TC04 — Registration Form Validation Using Soft Assertions", async({page}) => {
    await page.goto("https://demowebshop.tricentis.com/?utm_source=chatgpt.com")
    await page.getByRole('link',{name:"Register"}).click()
    await page.locator("#gender-male").click()
    await page.locator("#FirstName").fill("Harish") // any other getbyrole can we write..??
    await page.locator("#LastName").fill("Harry") 
    const EmailValidation = page.locator("#Email")
    await EmailValidation.fill("ABCD@gmail.com")
    await expect.soft(EmailValidation).toBeVisible()  
    await expect.soft(EmailValidation).toHaveValue("ABCD@gmail.com");

    await page.locator("#Password").fill("ABCD@09876")
    const PwdValidation = page.locator("#ConfirmPassword")
    await PwdValidation.fill("ABCD@09876")
    await expect.soft(PwdValidation).not.toBeEmpty()
    await expect.soft(PwdValidation).toHaveValue("ABCD@09876");

    await page.locator("#register-button").click()

})

test("TC05  — Product Details Using Soft Assertions", async({page}) => {
    await page.goto("https://demowebshop.tricentis.com/?utm_source=chatgpt.com")
    await page.locator("#small-searchterms").first().fill("Laptop")
    await page.getByRole('button',{name:'Search'}).press("Enter") 
    await page.locator(".product-item").click()
    const Productname = page.getByRole('heading',{name:"14.1-inch Laptop"})
    await expect.soft(Productname).toContainText("14")

    const Productprice = page.getByText("1590.00")
    await expect.soft(Productprice).toHaveText("150.00")

    const ProductImg = page.getByAltText("Picture of 14.1-inch Laptop")
    await expect(ProductImg).toBeVisible()

    const ProductAddtoCart = page.getByRole('button',{name:'Add to cart'})
    await ProductAddtoCart.click()
    await expect(ProductAddtoCart).toBeVisible()

    await page.locator(".cart-label").first().click()

    const Description = page.getByRole('link',{name:"14.1-inch Laptop"})
    await expect(Description).toBeVisible()

    await expect(page).toHaveURL("https://demowebshop.tricentis.com/cart")
})  

test("TC06 — Mouse Actions on Product", async({page}) => {
    await page.goto("https://demowebshop.tricentis.com/?utm_source=chatgpt.com")
    const Hoveraction = page.getByRole('link',{name:"14.1-inch Laptop"}).last()
    await Hoveraction.hover()
    await expect(Hoveraction).toBeVisible()

    await Hoveraction.click()
 
    const Doubleclck = page.locator("#addtocart_31_EnteredQuantity").first()
    await Doubleclck.dblclick()

    const RightClck = page.locator(".compare-products").click({button:'right'})
    //i didnt get the rightclick asserstions

})

test("TC07 — Search → Product → Cart → Verify", async({page}) => {
    await page.goto("https://demowebshop.tricentis.com/?utm_source=chatgpt.com")
    const Searchitem = page.locator("#small-searchterms").first()
    await Searchitem.fill("Computer")
    await Searchitem.press("Enter")

    const SearchList = page.locator(".search-results")
    await expect(SearchList).toBeVisible()
    
    const Productdetails = page
                              .locator(".product-item")
                              .filter({hasText: "Build your own cheap computer" });
    await Productdetails.click() 
  
    const ProductName = page.getByRole('heading',{name:"Build your own cheap computer"})
    await expect(ProductName).toContainText("cheap computer")
    
    const ProductPrice = page.locator(".price-value-72")
    await expect(ProductPrice).toContainText("800")
    
    await page.locator("#add-to-cart-button-72").first().click()
    const ItemCount = page.locator(".cart-qty").first()
    await expect(ItemCount).toHaveCount(1,{timeout:5000})

    await page.locator(".cart-label").first().click({timeout:3000})

    const ProductinCart = page.getByRole('link',{name:"Build your own cheap computer"})
    await expect(ProductinCart).toHaveText("Build your own cheap computer")

    const Qty = page.locator(".qty-input")
    await expect(Qty).toHaveValue("1")

    const UnitPrice = page.locator(".product-unit-price")
    await expect(UnitPrice).toContainText("815")

    const TotalPrice = page.locator(".product-subtotal")
    await expect(TotalPrice).toContainText("815")
})

test("TC08 — Multiple Products + Cart Validation", async({page}) => {
    await page.goto("https://demowebshop.tricentis.com/?utm_source=chatgpt.com")
   
    await page.getByRole('link',{name:"14.1-inch Laptop"}).first().click()
    await page.getByRole('button',{name:"Add to cart"}).first().click()
    
    await page.getByAltText("Tricentis Demo Web Shop").click()

    await page.getByRole('link',{name:"Build your own cheap computer"}).first().click()
    await page.getByRole('button',{name:"Add to cart"}).first().click()

    await page.getByAltText("Tricentis Demo Web Shop").click()

    await page.getByRole('link',{name:"Build your own expensive computer"}).first().click()
    await page.getByRole('button',{name:"Add to cart"}).first().click()
    
    await page.locator(".cart-label").first().click({timeout:5000})

    const CartItem = page.locator(".cart-item-row")
    await expect(CartItem).toHaveCount(3)

    const Product1 = page.locator(".cart-item-row").filter({has: page.getByRole('link',{name:"14.1-inch Laptop"})})
    await expect(Product1).toContainText("14.1-inch Laptop")

    const Product2 = page.locator(".cart-item-row").filter({has: page.getByRole('link',{name:"Build your own cheap computer"})})
    await expect(Product2).toContainText("Build your own cheap computer")
     
    const Product1Price = page.locator(".cart-item-row").filter({hasText :"1590.00"})
    await expect(Product1Price).toContainText("1590.00")
    
    const Product2Price = page.locator(".cart-item-row").filter({hasText :"815.00"}).first()
    await expect(Product2Price).toContainText("815.00")
    
    const Product1Qty = page.locator(".cart-item-row").filter({hasText :"1590.00"}).getByRole("textbox")
    await expect(Product1Qty).toHaveValue("1")

    const Product2Qty = page.locator(".cart-item-row").filter({hasText :"815.00"}).getByRole("textbox").first()
    await expect(Product2Qty).toHaveValue("1")
    
    await Product2Qty.fill("2")
    await Product2Qty.press("Enter")

    await expect(Product2Qty).toHaveValue("2")

    const TotalCartItem = page.locator(".cart-qty").first()
    await expect(TotalCartItem).toHaveText("(4)")
})

test("TC09 — Cart Modification + Soft Assertions", async({page}) => {
    await page.goto("https://demowebshop.tricentis.com/?utm_source=chatgpt.com")
    await page.getByRole('link',{name:"Build your own cheap computer"}).first().click()
    await page.getByRole('button',{name:"Add to cart"}).first().click()
    
    await page.getByAltText("Tricentis Demo Web Shop").click()

    await page.getByRole('link',{name:"Build your own expensive computer"}).first().click()
    await page.getByRole('button',{name:"Add to cart"}).first().click()
    await page.locator(".cart-label").first().click({timeout:5000})
    
    const Product1inCart = page.locator(".cart-item-row").filter({hasText:"Build your own cheap computer"})
    await expect.soft(Product1inCart).not.toBeVisible()
 
    const Product2inCart = page.locator(".cart-item-row").filter({hasText:"Build your own expensive computer"})
    await expect.soft(Product2inCart).not.toBeVisible()

    const Product1inQty = page.locator(".cart-item-row").filter({hasText:"Build your own cheap computer"}).getByRole("textbox")
    await expect.soft(Product1inQty).not.toHaveValue("1")
    
    const Product2inQty = page.locator(".cart-item-row").filter({hasText:"Build your own expensive computer"}).getByRole("textbox")
    await expect.soft(Product2inQty).not.toHaveValue("1")
    
    const Product1inPrc = page.locator(".cart-item-row").filter({hasText:"Build your own cheap computer"}).getByText("815.00").first()
    await expect.soft(Product1inPrc).not.toHaveText("815.00")

    const Product2inPrc = page.locator(".cart-item-row").filter({hasText:"Build your own expensive computer"}).getByText("1815.00").first()
    await expect.soft(Product2inPrc).not.toHaveText("1815.00")

    
    await Product1inQty.fill("2",{timeout:5000}) 
    await Product1inQty.press("Enter")
    await expect(Product1inQty).toHaveValue("2")

})

test(" TC10 — Full UI Interaction Challenge", async({page}) => {
    await page.goto("https://demowebshop.tricentis.com/?utm_source=chatgpt.com")
    // Search
    await page.locator("#small-searchterms").first().fill("Laptop")
    await page.getByRole('button',{name:'Search'}).press("Enter") 
    await page.locator(".product-item").click()
    const Productname = page.getByRole('heading',{name:"14.1-inch Laptop"})
    await expect(Productname).toBeVisible()
    // Product
    const Price = page.getByText("1590.00")
    await expect(Price).toHaveText("1590.00")

    const Hoveraction = page.getByRole('link',{name:"14.1-inch Laptop"}).last()
    await Hoveraction.hover()
    await expect(Hoveraction).toBeVisible()
    //Cart
    await page.getByRole('button',{name:"Add to cart"}).click({timeout:5000})
    const cartcount = page.locator(".cart-qty").first()
    await expect(cartcount).toHaveCount(1,{timeout:10000})

    await page.locator(".cart-label").first().click()

    const CartProductName = page.getByRole("link",{name:"14.1-inch Laptop"}) 
    await expect.soft(CartProductName).toHaveText("14.1-inch")

    const CartProductPrice = page.locator(".product-unit-price")
    await expect.soft(CartProductPrice).toContainText("15901")
    //Quantity
    const Product1inQty = page.locator(".cart-item-row").filter({hasText:"14.1-inch Laptop"}).getByRole("textbox")
    await Product1inQty.fill("2")
    await Product1inQty.press("Enter")
    await expect(Product1inQty).toHaveValue("2")
    //Mouse
    await Product1inQty.dblclick()
    await Product1inQty.click({button:'right'})

})

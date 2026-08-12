import { test, expect } from '@playwright/test';
//===============Double Click=================
test.skip("Locate the Double Click Target and perform a double-click using dblclick", async({page}) => {
    await page.goto("file:///C:/Users/Admin/OneDrive/Desktop/Playwright/pw_mouse_actions.html")
    await page.getByText('Double-click me').dblclick()
    await page.waitForTimeout(5000)

})

test.skip("Perform a double-click with a 500 ms delay between mouse actions", async({page}) => {
    await page.goto("file:///C:/Users/Admin/OneDrive/Desktop/Playwright/pw_mouse_actions.html")
    await page.getByRole('button',{name:'Delay 500 ms'}).first().dblclick({delay:500})
    await page.waitForTimeout(5000)

})  

test.skip("Perform a Shift + Double Click on the Double Click Target", async ({page}) => {
    await page.goto("file:///C:/Users/Admin/OneDrive/Desktop/Playwright/pw_mouse_actions.html")
    await page.getByText('Double-click me').dblclick({modifiers:["Shift"]})
    await page.waitForTimeout(5000)
})

test.skip("Perform a double-click at a specific position inside the target using x and y", async ({page}) => {
    await page.goto("file:///C:/Users/Admin/OneDrive/Desktop/Playwright/pw_mouse_actions.html")
    await page.locator('#dblTarget').dblclick({position:{x:1250,y:800}})
    await page.waitForTimeout(5000)
})

test.skip("Perform a force double-click on the target", async ({page}) => {
    await page.goto("file:///C:/Users/Admin/OneDrive/Desktop/Playwright/pw_mouse_actions.html")
    await page.locator('#dblTarget').dblclick({force:true})
    await page.waitForTimeout(5000)
})

test.skip("Perform a double-click with a 5-second timeout", async ({page}) => {
    await page.goto("file:///C:/Users/Admin/OneDrive/Desktop/Playwright/pw_mouse_actions.html")
    await page.locator('#dblTarget').dblclick({timeout:10000})
    await page.waitForTimeout(5000)
})

test.skip("Use trial: true to check whether the Double Click Target is actionable without actually double-clicking it", async ({page}) => {
    await page.goto("file:///C:/Users/Admin/OneDrive/Desktop/Playwright/pw_mouse_actions.html")
    await page.locator('#dblTarget').dblclick({trial:true})
    await page.waitForTimeout(5000)
})

//=================================Hover==============================

test.skip("Hover over the Hover Target and verify that the hover effect appears", async ({page}) => {
    await page.goto("file:///C:/Users/Admin/OneDrive/Desktop/Playwright/pw_mouse_actions.html")
    await page.locator('#hoverTarget').hover()
    await page.waitForTimeout(5000)
})

test.skip("Hover over the target using force: true", async ({page}) => {
    await page.goto("file:///C:/Users/Admin/OneDrive/Desktop/Playwright/pw_mouse_actions.html")
    await page.locator('#hoverTarget').hover({force:true})
    await page.waitForTimeout(5000)
})

test.skip("Perform a Shift + Hover on the Modifier Hover Target", async ({page}) => {
    await page.goto("file:///C:/Users/Admin/OneDrive/Desktop/Playwright/pw_mouse_actions.html")
    await page.locator('#hoverModifierTarget').hover({modifiers:['Shift']})
    await page.waitForTimeout(5000)
})

test.skip("Perform a Shift + Alt + Hover on the Modifier Hover Target", async ({page}) => {
    await page.goto("file:///C:/Users/Admin/OneDrive/Desktop/Playwright/pw_mouse_actions.html")
    await page.locator('#hoverModifierTarget').hover({modifiers:['Shift','Alt']})
    await page.waitForTimeout(5000)
})

test.skip("Hover at a specific X/Y position inside the Hover Position Target", async ({page}) => {
    await page.goto("file:///C:/Users/Admin/OneDrive/Desktop/Playwright/pw_mouse_actions.html")
    await page.locator('#hoverPositionTarget').hover({position:{x:191,y:172}})
    await page.waitForTimeout(5000)
})

test.skip("Hover over the target with a 5-second timeout", async ({page}) => {
    await page.goto("file:///C:/Users/Admin/OneDrive/Desktop/Playwright/pw_mouse_actions.html")
    await page.locator('#hoverPositionTarget').hover({timeout:5000})
    await page.waitForTimeout(5000)
})

test("Use trial: true to check whether the Hover Target is actionable without actually hovering", async ({page}) => {
    await page.goto("file:///C:/Users/Admin/OneDrive/Desktop/Playwright/pw_mouse_actions.html")
    await page.locator("#hoverTarget").hover({force:true})
    await page.waitForTimeout(5000)
})

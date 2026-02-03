import {test, firefox, chromium, webkit, expect} from '@playwright/test'

test.beforeEach('logging in before each test', async({page}) => {
    await page.goto('https://rahulshettyacademy.com/client')
    await page.locator('#userEmail').fill('testvarun@gmail.com')
    await page.locator('#userPassword').fill('Test@1234')
    await page.locator('#login').click()
})

test('Add to cart and verify', async({page}) => {
    // await page.goto('https://rahulshettyacademy.com/client')
    let prod1 = 'ADIDAS ORIGINAL'
    let prod2 = 'IPHONE 13 PRO'
    let cardBody = page.locator('.card-body')
    await page.waitForLoadState('domcontentloaded')
    await cardBody.filter({hasText: prod2}).locator('[style="float: right;"]').click();
    await cardBody.filter({hasText: prod1}).locator('[style="float: right;"]').click();
    await page.locator('[routerlink="/dashboard/cart"]').click()
    // await page.pause()
    let cartProducts = await page.locator('.cartSection').allTextContents();
    console.log(cartProducts)
})  


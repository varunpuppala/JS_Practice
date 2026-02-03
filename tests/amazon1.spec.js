import {test, expect, chromium, firefox} from '@playwright/test';

test("amazon products rating", {tag: '@mytest'}, async() => {
    const browser = await firefox.launch({headless: false, args: ['--start-maximized']});
    const context = await browser.newContext();
    const page = await context.newPage();    //creating new browser, context and page

    // await page.setViewportSize({width: 1366, height: 768});

    // const context = await browser.newContext();
    // const page = await context.newPage()     //using browser fixture by providing in the test function
                                                //as async({browser})

    await page.goto("https://www.amazon.in/")   //using page fixture by providing in the test function
                                                //async({page})
    await expect(page).toHaveTitle("Online Shopping site in India: Shop Online for Mobiles, Books, Watches, Shoes and More - Amazon.in");
    
    await page.getByPlaceholder("Search Amazon.in").fill("S24 Ultra");
    await page.click("#nav-search-submit-button") 

    let title_locator = page.locator('div[data-cy=title-recipe]').filter({hasNotText: 'Sponsored'});
    let price_locator = page.locator('.a-price-whole');

    await page.waitForLoadState('domcontentloaded');
    let allTitles = await title_locator.allInnerTexts();
    console.log(allTitles)

    if(allTitles.length > 1){
        console.log(await price_locator.nth(2).innerText());
    }


})
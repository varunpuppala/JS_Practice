import {test, expect, chromium, firefox} from '@playwright/test';

test("amazon products rating", {tag: '@mytest'}, async() => {
    const browser = await firefox.launch({headless: false, args: ['--start-maximized']});
    const context = await browser.newContext();
    // /** @type {import(@playwright/test).Page} */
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
        
    let rating_locator = page.locator("a.a-popover-trigger.a-declarative")
    // let title_locator = page.locator('.s-title-instructions-style').locator('span')
    let title_locator = page.locator('.s-title-instructions-style h2 span')
    await page.waitForLoadState("domcontentloaded")

    console.log(`count : ${await rating_locator.count()}`);
    let maxRating = 0, maxIndex;
    let minRating = Number((await rating_locator.nth(1).innerText()).substring(0,3));
    let minIndex;
    await page.waitfor
    for(let i=1; i<await rating_locator.count();i++){
        let rating = await rating_locator.nth(i).innerText()
        console.log(rating)
        if(maxRating<Number(rating.substring(0,3))){
            maxRating = Number(rating.substring(0,3));
            maxIndex = i;
        }
        if(minRating>Number(rating.substring(0,3))){
            minRating = Number(rating.substring(0,3));
            minIndex = i;
        }
        // console.log(`min rating : ${minRating}`)
        console.log(await title_locator.nth(i).textContent())
    }
    console.log(`Max Rating is ${maxRating} and Min Rating is ${minRating}`)
    console.log(`Max Index is ${maxIndex} and Min Index is ${minIndex}`)
    console.log(`Max Rating item title : ${await title_locator.nth(maxIndex).innerText()}`)
    console.log(`Min Rating item title : ${await title_locator.nth(minIndex).innerText()}`)
    // await title_locator.nth(maxIndex).click();
    // await page.pause()

    browser.close();
})


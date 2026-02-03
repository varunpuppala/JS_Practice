import {test, chromium, firefox} from '@playwright/test'

test.use({storageState: './sessionCookies/varunpuppala.json'})

test('Network Route test', {tag: '@route'}, async({browser}) => {
    let context = await browser.newContext()
    let page = await context.newPage()

    await page.route('**/dropdowns/property-types', (route) => {
        console.log(`Intercepting : ${route.request().url()}`)
        console.log(`Method used for request is : ${route.request().method()}`)
        const myOptions = [
        {
            "label": "varun",
            "value": 2
        },
        {
            "label": "vamsi",
            "value": 5
        },
        {
            "label": "fathima",
            "value": 7
        },
        {
            "label": "abc",
            "value": 8
        },
        {
            "label": "house 1",
            "value": 9
        },
        {
            "label": "house 2",
            "value": 11
        }
    ]
        route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify(myOptions)
        })
    })
    await page.goto('https://test-www.mymnet.com/pipeline/grid')
    await page.waitForLoadState('networkidle', {timeout: 120000})
    await page.locator('button.listing').click();

    let options = await page.locator('#propertyType option:not([hidden])').allInnerTexts()
    console.log(options)
    console.log('Clicked on + icon')

    await page.pause();
})
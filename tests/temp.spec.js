import {test, expect, firefox} from '@playwright/test';

test('temp', async()=> {
    let browser = await firefox.launch();
    let context = await browser.newContext();
    let page = await context.newPage();

    await page.goto('abc.com');
    page.on('dialog', (dialog) => {
        console.log(dialog.message());
        dialog.defaultValue();
        dialog.accept();
        dialog.dismiss();
    })
    await page.locator('dialogTrigger').click();

    let downloadPromise = page.waitForEvent('download');
    await page.locator('downloadBtn').click();
    let download = await downloadPromise;
    await download.saveAs('myDownloads/'+download.suggestedFilename());

    let popupPromise = page.waitForEvent('popup');
    await page.locator('newTabBtn').click();
    let popup = await popupPromise;
    await popup.bringToFront()
    await popup.locator().click()

    await page.mouse.down()

})
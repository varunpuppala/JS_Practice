// @ts-check
import { test, expect, firefox } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});

test.only('dialogs and alerts', async() => {
  const browser = await firefox.launch({headless: false});
  const context = await browser.newContext();
  const page = await context.newPage();

  let testvar = process.env.testVar;
  console.log(`testVar : ${process.env.testVar}`)
  console.log(`anothertestVar : ${process.env.anothertestVar}`)
  console.log(`Current working directory : ${process.cwd()}`)
  console.log(" ")
  await page.goto("https://rahulshettyacademy.com/AutomationPractice/")
  page.on("dialog", dialog => {       //adding event listener for dialog
      console.log(dialog.message());
      dialog.accept();
  });   
  await page.getByRole("button",{name:"Confirm"}).click();
  console.log("handled the confirm");
  //dialog
  page.on("dialog", dialog => console.log('dialog listener removed'));        //adding listener again is giving error
  await page.getByRole("button",{name: "Alert"}).click();
  console.log("handled the alert");
  //alert
})

/*

using module.exports, the reference of the classes is not being fetched by the child pages, works when we import using - const abc = require(path)
using export class , the ctrl+click to the methods works when we import in latest way import {} from 'abc'
 
use ctrl+l and ctrl+0 to collapse all functions and ctrl+k and ctrl+j to expand all
To Begin With : 
	Install node js, npm
	Install VS code (best for js)
	Install playwright 	    - npm init playwright@latest and choose the options as required
	check version 		    - npx playwright --version
	Update Playwright	    - npm install -D @playwright/test@latest
	See the report 		    - npx playwright show-report

    Run all tests           - npx playwright test
    Run in headed mode      - npx playwright test --headed
    Run on diff browsers    - npx playwright test --project webkit --project firefox
	Run specific test	    - npx playwright test tests/plyNotes.spec.js 
    Run with title          - npx playwright test -g "add a todo item"
    Run in debig mode       - npx playwright test tests/plyNotes.spec.js  --debug

    Run last failed test    - npx playwright test --last-failed

*/
import {test, expect, chromium, firefox, webkit} from '@playwright/test'
import { url } from 'inspector';
/* 
Playwright Test provides a test function to declare tests and expect function to write assertions.
*/
test('title of the test', async () => {
    //test body
} )
/*
You can tag tests by providing additional test details. Can filter the tests by the tags name in command line (-g) or 
from the config file using the grep
*/
test('test with tags', {tag: '@smoke'}, async () => {
    //test body
} )
/*
Test annotations are displayed in the test report, and are available to a custom reporter via TestCase.annotations
property.
*/
test('test with annotations', {annotation: {
    type: 'Issue',
    description: 'Description as applicable'}}, async () => {
    //test body
})
/*
test.only
Declares a focused test, only this test will be run in the entire file
Can have tags, annotations
*/
test.only('example test', async ({ page }) => {
    // ...
});
/*
Declares an afterAll hook that is executed once per worker after all tests.
When called in the scope of a test file, runs after all tests in the file. 
When called inside a test.describe() group, runs after all tests in the group.
Can declare with or without the title
 */
test.afterAll('after all hook title', async () => {
    console.log('Done with tests');
    // ... some actions
  });
//similarly beforeAll
test.beforeAll('Setup', async () => {
    console.log('Before tests');
  });
/*
Declares an afterEach hook that is executed after each test.
When called in the scope of a test file, runs after each test in the file. 
When called inside a test.describe() group, runs after each test in the group.
Can declare with or without the title
*/
test.afterEach('after each hook title', async ({ page }) => {
    console.log(`Finished ${test.info().title} with status ${test.info().status}`);
  
    if (test.info().status !== test.info().expectedStatus)
      console.log(`Did not run as expected, ended up at ${page.url()}`);
  });
  
  test('my test', async ({ page }) => {
    // ...
  });
//similarly beforeEach
test.beforeEach('before each hook title', async ({ page }) => {
  console.log(`Running ${test.info().title}`);
  await page.goto('https://my.start.url/');
});
test('my test 1', async ({ page }) => {
  expect(page.url()).toBe('https://my.start.url/');
});
/*
test.setTimeout
Changes the timeout for the current test test.
can be used in (before and after)each and (before and after)all hooks aswell
*/
test('test.setTimeout', async ({ page }) => {
    test.setTimeout(120000);
    // ...
});
/*
test.describe
Declares a group of tests.
test.describe(callback)
test.describe(title, callback)
test.describe(title, details, callback)
*/
test.describe('group of tests',{tag: '@groupedTests', annotation: {
    type: 'group test annotation',
    description: 'group test description'}}, () => {
    
    test.use({colorScheme: 'dark'}) //can use test.use which are applicable to tests under this describe

    test('test 1', async () => {
        //something
    });
    test('test 2', async () => {
        //something
    })
})
/*
test.describe.only
Focuses a group of tests. Only this describe will be run, remaining ones are skipped.
*/
test.describe.only('group of tests - only',{tag: '@groupedTests', annotation: {
    type: 'group test annotation',
    description: 'group test description'}}, () => {
    
    test.use({colorScheme: 'dark'}) //can use test.use which are applicable to tests under this describe

    test('test 1', async () => {
        //something
    });
    test('test 2', async () => {
        //something
    })
})
/*
test.describe.skip
Skips a group of tests. Except the tests in this desctibe, all the remaining ones are run.
*/
test.describe.skip('group of tests - skip',{tag: '@groupedTests', annotation: {
    type: 'group test annotation',
    description: 'group test description'}}, () => {
    
    test.use({colorScheme: 'dark'}) //can use test.use which are applicable to tests under this describe

    test('test 1', async () => {
        //something
    });
    test('test 2', async () => {
        //something
        
    })
})
/*
test.describe.configure
Configures the enclosing scope.
has options : mode, retries and timeout
 */
//Runs the tests in parallel using parallel workers
test.describe.configure({ mode: 'parallel',retries: 2, timeout: 20000 });
test('runs in parallel 1', async ({ page }) => {});
test('runs in parallel 2', async ({ page }) => {});
// Runs multiple desctibes in parallel but the tests inside them in serial 
// test.describe.configure({ mode: 'parallel' });

test.describe('A, runs in parallel with B', () => {
  test.describe.configure({ timeout: 60000 });
  test('in order A1', async ({ page }) => {});
  test('in order A2', async ({ page }) => {});
});

test.describe('B, runs in parallel with A', () => {
  test.describe.configure({ timeout: 80000 });
  test('in order B1', async ({ page }) => {});
  test('in order B2', async ({ page }) => {});
});
/*
test.fail
You can declare a test as failing, so that Playwright ensures it actually fails.
While declaring : 
test.fail(title, body)
test.fail(title, details, body)
During Runtime :
test.fail(condition, description)
test.fail(callback, description)
test.fail()
*/
test('test.fail', async ({ page, browserName }) => {
  test.fail(browserName === 'webkit', 'This feature is not implemented for Mac yet');
  // ...
});
/*
test.info
Returns information about the currently running test. This method can only be called during the test execution.
*/
test('test.info', async ({ page }) => {
    // ...
    await test.info().attach('screenshot', { path: 'screenshotpath'});
});

/*
test.skip
Skip a test. Playwright will not run the test past the test.skip() call.
To declare a skipped test:
test.skip(title, body)
test.skip(title, details, body)

To skip a test at runtime:
test.skip(condition, description)
test.skip(callback, description)
test.skip()
 */
test.skip('test.skip', async ({ page }) => {
  // ...this test never runs
});

test('test.skip Safari-only test', async ({ page, browserName }) => {
    //some actions or not
  test.skip(browserName !== 'webkit', 'This feature is Safari-only');
  // ...this test is skipped when test.skip line is reached
});
/*
test.slow
Marks a test as "slow". Slow test will be given triple the default timeout.
can give directly or with a condition or callback function
*/
test('test.slow', async ({ page, browserName }) => {
    test.slow();       
    test.slow(browserName === 'webkit', 'This feature is slow in Safari');
    // ...
  });
/*
test.step
Declares a test step that is shown in the report.
*/
test('test.step', async ({ page }) => {
    await test.step('Log in', async () => {
      // ...
    });
  
    await test.step('Outer step', async () => {
      // ...
      // You can nest steps inside each other.
      await test.step('Inner step', async () => {
        // ...
      });
    });
  });
/*
test.use
Specifies options or fixtures to use in a single test file or a test.describe() group. 
Most useful to set an option, for example set locale to configure context fixture.
*/
test.use({ locale: 'en-US' });
test('test.use', async ({ page }) => {
  // Default context and page have locale as specified
});
//---------------------------------------------------------------------------------------------------------------------
/*
Locators
*/
test('all locators', async ({page}) => {
    await page.goto('www.example.com');
    //when locator points to multiple elements, this returns an array of those elements
    const multipleLocs = await page.locator('#locator').all()
    //returns an array of innerTexts of the matching locators
    const texts = await page.getByRole('link').allInnerTexts();
    //returns an array of textContent of the matching locators
    const texts1 = await page.getByRole('link').allTextContents();
    //matches both the locator and matching locator
    const button = page.getByRole('button').and(page.getByTitle('Subscribe'));
    //blur - removes the keyboard focus from the element
    await page.locator('').blur();
    await locator.blur();
    //check - Ensure that checkbox or radio element is checked.
    await page.getByRole('checkbox').check();   //by default clicks at the center of the element
    await page.getByRole('checkbox').check({force: true});  //skips the actionability checks
    await page.getByRole('checkbox').check({timeout: 10000});   //timeout for the action
    await page.getByRole('checkbox').check({trial: true});  //does the actionability checks but skips the action 
    //uncheck
    await page.getByRole('checkbox').uncheck();
    //clear - Clear the input field.
    await page.getByRole('textbox').clear({force: false, timeout: 20000});
    //click - Click an element.
    await page.getByRole('button').click();
    await page.getByRole('button').click({button: 'left'}); //or right or middle
    await page.getByRole('button').click({clickCount: 2});  //default to 1
    await page.getByRole('button').click({delay: 200}); //delay between mouseup and mousedown event
    await page.getByRole('button').click({force: true});    //skips the actionability checks
    //Modifier keys to press. Ensures that only these modifiers are pressed during the operation, 
    //and then restores current modifiers back. If not specified, currently pressed modifiers are used.
    //"ControlOrMeta" resolves to "Control" on Windows and Linux and to "Meta" on macOS.
    //Ex : ctrl+click will open a link in the new tab which usually opens in the same tab
    await page.getByRole('button').click({modifiers: ['Alt','Control','ControlOrMeta','Meta','Shift']});
    await page.getByRole('checkbox').click({trial: true});  //does the actionability checks but skips the action 
    //count - Returns the number of elements matching the locator.
    const count = await page.getByRole('listitem').count();
    //dblclick - Double-click an element.
    await locator.dblclick();
    await locator.dblclick(options);  //same options as a click
    //dragTo - Drag the source element towards the target element and drop it.
    const source = page.locator('#source');
    const target = page.locator('#target');
    await source.dragTo(target);
    //fill - Set a value to the input field.
    await page.getByRole('textbox').fill('example value',{force: false, timeout: 20000});
    //filter - This method narrows existing locator according to the options, 
    //for example filters by text. It can be chained to filter multiple times.
    await page.locator('#parentLocator').filter({has: page.locator('#childLocator')}).click();
    await page.locator('#parentLocator').filter({hasNot: page.getByRole('link',{name: 'a link'})}).click();
    await page.locator('#parentLocator').filter({hasText: 'abcd'}).fill('xyz')
    await page.locator('#parentLocator').filter({hasNotText: 'xyz'}).screenshot();
    //first - Returns locator to the first matching element.
    await page.locator('#anyLocator').first().click();
    //last - Returns locator to the last matching element.
    const banana = page.getByRole('listitem').last();
    //focus - calls focus on the element
    await page.locator('#abc').focus({timeout: 20000});
    //frameLocator - When working with iframes, you can create a frame locator that will enter the iframe and
    //allow locating elements in that iframe:
    await page.frame({url : ''})
    await page.frame('frameName')
    const iframe = page.frameLocator('#locatorOfTheiFrame') 
    await iframe.locator('#aButton').click();
    //getAttribute - Returns the matching element's attribute value.
    await page.locator('#abc').getAttribute('data-id'); //returns value of the attribute given
    // getByAltText        <img alt='Playwright logo'>
    // getByLabel       <input aria-label="Username"> or , <label>abcd</label>
    // getByPlaceholder
    // getByRole
    await page.getByRole('button', {
         name: 'submit',
         exact: true,
         checked: true,
         disabled: false,
         includeHidden: true,
         pressed: true,
         selected: true
        }).click();
    // getByTestId      <button data-testid="directions">Itinéraire</button>
    // getByText
    page.getByText('Hello', { exact: true });
    // getByTitle       <span title='Issues count'>25 issues</span>
    //hover - Hover over the matching element.
    await page.getByRole('link').hover();
    // innerText
    await page.locator('#abc').innerText({timeout: 20000});
    //inputValue - Returns the value for the matching <input> or <textarea> or <select> element.
    const value = await page.getByRole('textbox').inputValue();
    // isChecked - Returns whether the element is checked. Throws if the element is not a checkbox or radio input.
    // isDisabled - Returns whether the element is disabled, the opposite of enabled.
    // isEditable - Returns whether the element is editable. If the target element is not an <input>, <textarea>,
    // <select>,[contenteditable] and does not have a role allowing [aria-readonly], this method throws an error.
    // isEnabled - Returns whether the element is enabled.
    // isHidden
    // isVisible
    const checked = await page.getByRole('checkbox').isChecked();
    const disabled = await page.getByRole('button').isDisabled();
    const editable = await page.getByRole('textbox').isEditable();
    const enabled = await page.getByRole('button').isEnabled();
    const hidden = await page.getByRole('button').isHidden();
    const visible = await page.getByRole('button').isVisible();
    //chaining locators - 
    await page.locator('#parent').locator('#child',{has,hasNot,hasText,hasNotText}).innerText();   
    //nth - Returns locator to the n-th matching element. It's zero based, nth(0) selects the first element.
    const fruit = await page.getByRole('listitem').nth(2).textContent();
    //press, pressSequentially
    //F1 - F12, Digit0- Digit9, KeyA- KeyZ, Backquote, Minus, Equal, Backslash, Backspace, Tab, Delete, Escape, 
    //ArrowDown, End, Enter, Home, Insert, PageDown, PageUp, ArrowRight, ArrowUp
    //Modifiers :  'Alt','Control','ControlOrMeta','Meta','Shift'
    await page.getByRole('textbox').press('Backspace');
    await page.getByRole('textbox').press('ControlOrMeta+A');
    await page.getByRole('textbox').press('ControlOrMeta+Shift+T');
    await locator.pressSequentially('Hello'); // Types instantly
    await locator.pressSequentially('World', { delay: 100 }); // Types slower, like a user
    //screenshot
    await page.getByRole('link').screenshot({path: 'path to save it',type: 'jpeg',});
    //selectOption - Selects option or options in <select>.
    // single selection matching the value or label
    element.selectOption('blue');
    element.selectOption(2);

    // single selection matching the label
    element.selectOption({ label: 'Blue' });

    // multiple selection for red, green and blue options
    element.selectOption(['red', 'green', 'blue']);

    //waitFor - Returns when element specified by locator satisfies the state option.
    await page.locator('#abc').waitFor({state: 'attached',timeout:10000}) //detached or visible or hidden
})  
//---------------------------------------------------------------------------------------------------------------------
test('page methods', async ({page}) => {
    await page.bringToFront()       
    await page.close()  
    page.context()        //returns the context current page belongs to
    await page.dragAndDrop('#sourceLocator', '#targetLocator')
    page.frame('frameName or frameUrl',{url: 'frameUrl'});//returns matching frame based on name or url
    page.frameLocator('#locatorOfFrame')
    page.frames()   //returns array of frames attached to the page
    /*
    getByAltText
    getByLabel
    getByPlaceholder
    getByRole
    getByTestId
    getByText
    getByTitle
    */
    await page.goBack({waitUntil: 'domcontentloaded'})    //navigates back
    await page.goForward({waitUntil: 'networkidle',timeout:10000})      //navigates forward
    await page.goto('url to open',{timeout: 30000, waitUntil: 'domcontentloaded'});
    page.isClosed()     //indicates the page is closed
    //Keyboard presses
    await page.keyboard.press('ControlOrMeta+A');
    page.locator('css locator or xpath',{has,hasNot,hasText,hasNotText});
    page.mainFrame();   //returns the page's main frame
    await page.pause()        //pauses the test execution and opens playwright inspector
    await page.reload()       //reloads the current page
    await page.screenshot({fullPage: true, type: 'png', path: 'screenshot.png',timeout: 20000})
    page.setDefaultNavigationTimeout(20000)
    page.setDefaultTimeout(30000)
    //This setting will change the default maximum time for all the methods accepting timeout option.
    await page.setViewportSize({width: 1920, height: 1080})
    await page.title()    //returns the title of the page
    page.url()      //returns the url
    page.viewportSize()     //returns the viewport sizw of the page
    const dialogPromise = page.waitForEvent('dialog')     //event listerner promise
    page.waitForEvent('download')
    page.waitForEvent('popup')
    page.waitForEvent('filechooser')
    page.waitForTimeout('20000');
    page.waitForLoadState('domcontentloaded')
    page.waitForLoadState('networkidle')
    page.on('dialog', dialog => dialog.accept())
    page.off('dialog')
})
test('generic assertions', async({page}) => {
    await expect(valueObject).toBe(anotherObject);
    await expect(valueObject.key).toBe('a value')

    await expect(someValueBool).toBeTruthy()
    await expect(someValueBool).toBeFalsy()
    await expect(value).toBeGreaterThan(1)
    await expect(value).toBeGreaterThanOrEqual(42)
    await expect(value).toBeLessThan(10)
    await expect(value).toBeLessThanOrEqual(20)
    await expect(value).toBeNaN()
    await expect(value).toBeNull()
    await expect(value).toBeUndefined()
    const value = 'Hello, World';
    expect(value).toContain('World');
    const val = [1, 2, 3];
    expect(value).toContain(2); //for array and set
    expect(value).toEqual({ prop: 1 })
    expect('Hello, World').toHaveLength(12)

    //not
    expect(value).not.toBe(2)   //checks for opposite condition
})
test('locator assertions', async({page}) => {
    await expect(page.getByText('Name'), 'should be logged in').toBeVisible();  //cusotom expect message
    await expect(page.locator('#exampleLocator')).toBeAttached();   //ensures element is connected to DOM/Shadow Root
    await expect(page.locator('#exampleLocator')).toBeChecked();    //Ensures the Locator points to a checked input
    await expect(page.locator('#exampleLocator')).toBeDisabled();   //Ensures the Locator points to a disabled element
    await expect(page.locator('#exampleLocator')).toBeEditable();   //Ensures the Locator points to an editable element
    await expect(page.locator('#exampleLocator')).toBeEmpty(); //Ensures the Locator points to an empty editable element or to a DOM node that has no text.
    await expect(page.locator('#exampleLocator')).toBeEnabled(); //Ensures the Locator points to an enabled element.
    await expect(page.locator('#exampleLocator')).toBeFocused();
    await expect(page.locator('#exampleLocator')).toBeHidden();
    await expect(page.locator('#exampleLocator')).toBeInViewport({ratio: 0.5}); //atleast half element in viewport
    await expect(page.locator('#exampleLocator')).not.toBeInViewport();  //element not to be on viewport
    await expect(page.locator('#exampleLocator')).toBeVisible() 
    await expect(page.locator('#exampleLocator')).toContainText('a subtext')
    await expect(page.locator('#exampleLocator')).toContainText(['Text 1', 'Text 3']);
    await expect(page.locator('#exampleLocator')).toHaveAttribute('attribute name','attribute value',{ignoreCase: true})
    await expect(page.locator('#exampleLocator')).not.toHaveAttribute('just the attribute name')
    await expect(page.locator('#exampleLocator')).not.toHaveClass('class name')
    await expect(page.locator('#exampleLocator')).toHaveClass(['component', 'component selected', 'component'])
    await expect(page.locator('#exampleLocator')).toHaveCount(2)    //ensures locator matches the given count
    await expect(page.locator('#exampleLocator')).toHaveCSS('display','flex')
    await expect(page.locator('#exampleLocator')).toHaveId('lastname')
    await expect(page.locator('#exampleLocator')).toHaveRole('button')
    await expect(page.locator('#exampleLocator')).toHaveText('welcome user')
    await expect(page.locator('#exampleLocator')).toHaveText(['Text 1', 'Text 2', 'Text 3']);
})

test('page assertions', async({page}) => {
    await expect(page).toHaveTitle('Title of page')
    await expect(page).toHaveURL('url of the page')
    await expect(page).not.toHaveURL('url of the page')
})
/*
• Playwright Test is based on the concept of test fixtures. 
• Test fixtures are used to establish the environment for each test, giving the test everything it needs.
• The argument inside the async function {} in test function, tells playwright to setup the corresponding fixture
and provide it to the test function
• Pre-defined fixtures in playwright are 
    page - Isolated page for this test run.
    context - Isolated context for this test run. The page fixture belongs to this context as well.
    browser - Browsers are shared across tests to optimize resources.
    browserName - The name of the browser currently running the test. Either chromium, firefox or webkit.
    request - Isolated APIRequestContext instance for this test run.
*/
test("default browser fixture", async({browser}) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    
    await page.goto("https://www.google.com");
    console.log(await page.title());
})

test("default page fixture", async({page}) => {
    await page.goto("https://www.google.com");
    console.log(await page.title());
})

test('custom fixture', async() => {
    const browser = await firefox.launch({headless: false});
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://www.google.com/")
    console.log(await page.title())
})      


test('browser launch arguments and browser methods', async() => {
    const browser3 = await firefox.launch({args:['--start-maximized']})  //pass command line arguments to browser
    const browser6 = await firefox.launch({downloadsPath:'./downloads-path'})  //set custom downloads path
    const browser = await firefox.launch({headless: false})  //runs in headed mode (ui is visible)
    const browser7 = await firefox.launch({proxy:{  //configure proxy server
                                            server: 'www.exampleProxyServer.com',
                                            bypass: 'localhost,127.0.0.1'
                                        }})
    const browser4 = await firefox.launch({ignoreDefaultArgs:['--enable-automation']})
    const browser2 = await firefox.launch({slowMo: 1000})  //slows down execution by specified ms
    const browser1 = await firefox.launch({timeout: 20000}) // timeout for browser launch in ms
    const browser5 = await firefox.launch({tracesDir: './trace-output'})  //dir to store playwright traces

    browser.browserType() //Get the browser type (chromium, firefox or webkit)
    browser.contexts()  //returns array of all the contexts of current browser instance
    browser.close()  //closes browser and all of its pages
    browser.isConnected()  //true if browser is connected
    browser.newContext()  //creates new browser context, like an incognito session
    browser.newPage()  //creates new page in new browser context
    browser.version()  //returns the browser version
})

test('newContext arguments and context methods', async() => {
    const context = await browser.newContext({acceptDownloads: true}) //allows automatic donwloads, default true
    const context1 = await browser.newContext({baseURL:'www.baseurl.com'}) //in page.goto, we can give the part addditonal to the base url
    const context2 = await browser.newContext({colorScheme:'dark'}) //or light
    const context3 = await browser.newContext({bypassCSP: true})  //bypasses the content security policy restrictions
    const context4 = await browser.newContext({deviceScaleFactor: 1})  //defines device's pixel ratio,default is 1
    const context5 = await browser.newContext({extraHTTPHeaders:{}})  //adds custom http headers to all requests
    const context6 = await browser.newContext({geolocation:{latitude:123, longitude: 456, accuracy: 1}})
    const context7 = await browser.newContext({hasTouch: true})
    const context8 = await browser.newContext({ignoreHTTPSErrors: true})  //ignores invalid ssl certificate errors
    const context10 = await browser.newContext({isMobile: true})  //simulates mobile devices
    const context11 = await browser.newContext({javaScriptEnabled: true}) //enables / disable JS execution, default true
    const context12 = await browser.newContext({locale: 'en-US'})  //sets browser language
    const context13 = await browser.newContext({offline: true})  //simulates offline mode
    const context14 = await browser.newContext({permissions:['accelerometer','ambient-light-sensor',
        'background-sync','camera','clipboard-read','clipboard-write','geolocation','gyroscope',
        'magnetometer','microphone','midi-sysex','midi','notifications','payment-handler','storage-access']})
    const context15 = await browser.newContext({proxy:{server: 'proxy server',
                                                        username: 'username',
                                                        password: 'password'
                                                    }})
    const context16 = await browser.newContext({viewport:{width: 1920, height: 1080}})  //sets  viewport size

    await context.storageState({path: 'auth.json'}) //save the session state
    const contextNew = await browser.newContext({storageState: 'auth.json'})  //loading the saved session
    
    //methods on the created context--------------------------------------------------------------------------
    await context.addCookies([{name: 'session', value: 'abc123', url: 'abc.com', domain: 'example.com',
        expires: 10000, path: '/api/v1'
    }])

    context.browser() //returns the browser instance of the context

    await context.clearCookies();  //clears the cookies
    await context.clearCookies({ name: 'session-id' });
    await context.clearCookies({ name: 'session-id', domain: 'my-origin.com' });

    await context.close() //closes the context

    await context.cookies()  //returns all the cookies of the context
    await context.cookies('www.example.com')  //returns the cookies affecting the specified url

    await context.clearPermissions()  //clears the granted permissions
    await context.grantPermissions(['accelerometer','ambient-light-sensor','background-sync',
        'camera','clipboard-read','clipboard-write','geolocation','gyroscope','magnetometer','microphone',
        'midi-sysex','midi','notifications','payment-handler','storage-access'],{origin: 'www.example.com'})
    await context.newPage()  //opens new tab in the current session
    await context.route('url', handler);
    await context.storageState({path: 'auth.json'}) //save the session state
    await context.setGeolocation({latitude:123, longitude: 456, accuracy: 1})
    await context.setOffline()
})
/*
dialog.accept()
dialog.dismiss()
dialog.message()  A message displayed in the dialog.
dialog.type()   Returns dialog's type, can be one of alert, beforeunload, confirm or prompt.
*/
test('dialogs and alerts', async() => {
    const browser = await firefox.launch({headless: false});
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/")
    page.on("dialog", (dialog) => {       //adding event listener for dialog
        console.log(dialog.message());
        dialog.accept();
    });   
    await page.getByRole("button",{name:"Confirm"}).click();
    console.log("handled the confirm");
    //dialog
    // page.on("dialog", dialog => dialog.accept());        //adding listener again is giving error
    await page.getByRole("button",{name: "Alert"}).click();
    console.log("handled the alert");
    //alert
    page.off("dialog")
    page.on('dialog', (dialog) => {
        console.log(dialog.message())
        console.log(dialog.accept())
    })
})

test('downloads', async ({page}) => {
    await page.goto('www.example.com');

    const downloadPromise = page.waitForEvent('download');
    await page.locator('#downloadButton').click();
    const download = await downloadPromise;

    await download.cancel()     //cancels the download
    await download.delete()     //Deletes the downloaded file. Will wait for the download to finish if necessary.
    await download.failure()    //Returns download error if any. Will wait for the download to finish if necessary.
    download.page()     //gets the page that the download belongs to
    await download.path()    //Returns path to the downloaded file for a successful download, or throws for a failed/canceled download.
    await download.saveAs('/path/to/save/at/' + download.suggestedFilename());
    download.url()      //Returns downloaded url.

})

test('handle tabs', async() => {
    const browser = await firefox.launch({headless: false});
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/")
    const popupPromise = page.waitForEvent("popup")     //this is event listener, listening for a popup
    await page.locator("#opentab").click();
    const popup = await popupPromise;
    console.log(await popup.title());

    await page.bringToFront();
    console.log(await page.title());

    await popup.bringToFront();
    console.log(await popup.title());
})

test('handle tabs - get all tabs', async() => {
    const browser = await firefox.launch({headless: false, timeout: 60000, slowMo:1000});
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/")
    await page.locator("#opentab").click();
    await page.bringToFront();
    await page.locator("#opentab").click();
    await page.bringToFront();
    await page.locator("#opentab").click();

    const pages = context.pages();
    console.log(pages.length);
    for(let i=0; i<pages.length; i++){
        await pages[pages.length-1-i].bringToFront();
        await page.waitForTimeout(2000);
    }
})

test('handle windows', async() => {
    const browser = await firefox.launch({headless: false});
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/")

    const popupPromise = page.waitForEvent("popup")     //this is event listener, listening for a popup
    await page.locator("#openwindow").click();
    const popup = await popupPromise;
    console.log(await popup.title());

    await page.bringToFront();
    console.log(await page.title());

    await popup.bringToFront();
    console.log(await popup.title());
})

test('radio and checkbox', async() => {
    const browser = await firefox.launch({headless: true});
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.getByText("Male",{exact: true}).click();
    console.log(await page.getByText("Male",{exact: true}).isChecked())

    console.log(await page.getByRole("checkbox", {name: "Wednesday"}).isChecked())
    await page.getByRole("checkbox", {name: "Wednesday"}).check();
    console.log(await page.getByRole("checkbox", {name: "Wednesday"}).isChecked())
    await page.getByRole("checkbox", {name: "Wednesday"}).uncheck();
    console.log(await page.getByRole("checkbox", {name: "Wednesday"}).isChecked())
    await page.getByRole("checkbox", {name: "Wednesday"}).check();
    console.log(await page.getByRole("checkbox", {name: "Wednesday"}).isChecked())
})

test('combobox or dropdown', async() => {
    const browser = await firefox.launch({headless: false});
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://testautomationpractice.blogspot.com/");
    const country = page.locator("#country");
    await country.scrollIntoViewIfNeeded();
    await country.selectOption("india");
})

test('fill text', async() => {
    const browser = await firefox.launch({headless: false});
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.getByPlaceholder("Enter Name").type("Varun");
    await page.locator("#email").fill("example@email.com");
    await page.getByPlaceholder("Enter Phone").pressSequentially("9123456789",{delay: 200});
    await page.getByRole("textbox",{name: "Address:"}).fill("Address is HNo 123, street, city, state, country, pincode")
})

test('upload files', async() => {
    const browser = await firefox.launch({headless: false});
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.locator("#singleFileInput").scrollIntoViewIfNeeded();
    await page.locator("#singleFileInput").setInputFiles("data/text.txt")
    console.log("Uploaded a file")

    const fileChooserPromise = page.waitForEvent("filechooser");
    await page.locator("#multipleFilesInput").click();
    const fileChooser = await fileChooserPromise;
    await fileChooser.setFiles(['data/text.txt','data/text 1.txt','data/text 2.txt'],{timeout: 2000});
    console.log("Uploaded multiple files")
    fileChooser.isMultiple();       //Returns whether this file chooser accepts multiple files.
    // await page.pause()
})

test('handle frames', {tag: "@handleFrames"}, async() => {
    const browser = await firefox.launch({headless: false});
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://practice-automation.com/iframes/");
    const frame = page.frameLocator("#iframe-1");

    await frame.getByRole("link",{name: "Get Started"}).scrollIntoViewIfNeeded();
    await frame.locator(".navbar__item.dropdown ").hover();
    await frame.locator(".dropdown__menu").getByRole('link',{name: "Java"}).click();
    
    await frame.getByRole("link",{name: "Get Started"}).click();

    // await frame.getByRole('link',{name: "Frames"}).scrollIntoViewIfNeeded();
    await frame.getByRole('link',{name: "Frames"}).click();
})

test('drag and drop', async()=>{
    const browser = await firefox.launch({headless: false});
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.locator("#draggable").dragTo(page.locator("#droppable"));
    await page.dragAndDrop()
    await expect(page.locator("#droppable")).toHaveText("Dropped!");
    console.log(await page.locator("#droppable").innerText());
})

test('forward and backward', async()=>{
    const browser = await webkit.launch({headless: false});
    const context = await browser.newContext();
    const page = await context.newPage();
    
    page.goto("https://playwright.dev/python/docs/intro")
    await page.getByRole("link",{name: "Installation", exact: true}).click();
    console.log(await page.getByRole("heading",{level: 1}).innerText())
    await page.waitForTimeout(2000);    
    await page.getByRole("link",{name: "Writing tests", exact: true}).click();
    console.log(await page.locator("h1").innerText())
    await page.waitForTimeout(2000);
    await page.getByRole("link",{name: "Generating tests", exact: true}).click();
    console.log(await page.locator("h1").innerText())
    await page.waitForTimeout(2000);

    await page.goBack()
    console.log(await page.locator("h1").innerText())
    await page.goBack()
    console.log(await page.locator("h1").innerText())
    await page.goForward()
    console.log(await page.locator("h1").innerText())
    await page.goForward()
    console.log(await page.locator("h1").innerText())
})

test('screenshot', async () => {
    const browser = await firefox.launch({headless: false, slowMo: 1000});
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://playwright.dev/python/docs/intro");
    await page.screenshot({path: "screenshot.png",fullPage: true,type:"png"});
    await page.screenshot({path: "screenshot1.jpeg"});

    browser.close();
})





import {firefox, test} from '@playwright/test'
test('JS Playwright reference notes', async({page}) => {
    await page.goto("https://www.amazon.in/")
    async function wait(ms) {
        await new Promise((x) => setTimeout(x,ms*1000))
    }
    await wait(5);
    console.log(await page.title());
})

test('JS Playwright Everything', async() => {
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
    browser.close()  //closes browser and all of its pages
    browser.isConnected()  //true if browser is connected
    browser.newContext()  //creates new browser context, like an incognito session
    browser.newPage()  //creates new page in new browser context
    browser.version()  //returns the browser version


    //newContext options---------------------------------------------------------------------------------------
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
    const context14 = await browser.newContext({permissions:['accelerometer','ambient-light-sensor','background-sync',
        'camera','clipboard-read','clipboard-write','geolocation','gyroscope','magnetometer','microphone',
        'midi-sysex','midi','notifications','payment-handler','storage-access']})
    const context15 = await browser.newContext({proxy:{server: 'proxy server',
        username: 'username',
        password: 'password'
    }})

    await context.storageState({path: 'auth.json'}) //save the session state
    const contextNew = await browser.newContext({storageState: 'auth.json'})  //loading the saved session

    const context16 = await browser.newContext({viewport:{width: 1920, height: 1080}})  //sets the viewport size
    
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

    //
    const page = await context.newPage()

    await page.evaluate(() => {
        window.scroll(0,1000)
    })
})
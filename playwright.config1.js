// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  //Path to the global setup file. This file will be required and run before all the tests.
  globalSetup: './global-setup',
  //Path to the global teardown file. This file will be required and run after all the tests
  globalTeardown: './global-teardown',
  //Maximum time in milliseconds the whole test suite can run. Zero timeout (default) disables this behavior.
  globalTimeout: process.env.CI ? 60 * 60 * 1000 : undefined,
  //Filter to only run tests with a title matching one of the patterns.
  grep: /@smoke/,
  //Filter to only run tests with a title not matching one of the patterns.
  grepInvert: /@noRun/,
  //Whether to skip snapshot expectation
  ignoreSnapshots: !process.env.CI,
  //The maximum number of test failures for the whole test suite run. After reaching this number, 
  // testing will stop and exit with an error. Setting to zero (default) disables this behavior.
  maxFailures: process.env.CI ? 1 : 0,
  //Config name is visible in the report and during test execution
  name: 'acceptance tests',
  //output directory for files created during test execution
  outputDir: './test-results',
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html',
  timeout: 5 * 60 * 1000,

  expect:{
    timeout: 10000,
  },

  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    acceptDownloads: true,  //default false
    actionTimeout: 0,   //default timeout for each playwright action, default 0
    /* Base URL to use in actions like `await page.goto('/')`. */
    baseURL: 'http://127.0.0.1:3000',
    browserName: 'firefox',
    colorScheme: 'dark', //dark,light
    geolocation: {longitude: 12.4712, latitude: 41.2934},
    headless: false,
    ignoreHTTPSErrors: true,
    locale: 'en-US',
    navigationTimeout: 10000,
    offline: false,
    permissions: ['accelerometer','ambient-light-sensor','background-sync',
        'camera','clipboard-read','clipboard-write','geolocation','gyroscope','magnetometer','microphone',
        'midi-sysex','midi','notifications','payment-handler','storage-access'],
    proxy:{
        server: 'http://myproxy.com:3128',
        username: 'username',
        password: 'password',
        bypass: 'localhost',
    },
    screenshot: 'on',      //on, off, on-first-failure, only-on-failure
    storageState: 'storageState.json',   //save the session details, auth, cookies, local storage, session storage etc

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'off',
    video: 'on-first-retry',
    viewport: { width: 1920, height: 1080 }
  },

  /* Configure projects for major browsers */
  projects: [
    // {
    //   name: 'chromium',
    //   use: { ...devices['Desktop Chrome'] },
    // },

    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },

    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  webServer: {
    command: 'npm run start',
    url: 'http://127.0.0.1:3000',
    reuseExistingServer: !process.env.CI,
  },
});


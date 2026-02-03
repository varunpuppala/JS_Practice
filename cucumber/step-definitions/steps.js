const {When, Then} = require('@cucumber/cucumber')
const { request } = require('@playwright/test')

let response;

When('I send a GET request to {string}', async(url) => {
    const requestContext = await request.newContext();
    response = await requestContext.get(url)
    console.log('Sent Get request')
})

Then('the response status should be {int}', async(statusCode) => {
    if(response.status() == statusCode){
        console.log('Status code matched')
    }
    else{
        console.log('Status code mismatch')
    }
})

Then('the response should contain {string}', async(text) => {
    const body = await response.text();
    if(body.includes(text)){
        console.log('Expected text found')
    }
    else{
        console.log('Expected text not found')
    }
})
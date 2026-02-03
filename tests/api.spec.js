import {test, request} from '@playwright/test'

let token;
/**@type {import ('@playwright/test').APIRequestContext} */
let requestContext;
test.beforeAll('fetching the token', async () => {
    requestContext = await request.newContext({baseURL: 'https://nonprod-mule.lululemon.com'});
    let headers = {
        'Content-Type':'application/x-www-form-urlencoded'
    }
    let form = {
        'grant_type':'CLIENT_CREDENTIALS',
        'client_id':'211f9a59331247848e91afe61290f2a5',
        'client_secret':'06101B2d05Ae4aCDbe10D98689E033fa'
    }
    let response = await requestContext.post('/mule4-oauth2/token',{
        form: form,
        headers: headers
    })
    console.log(response)
    let responseBody = await response.json();
    token = responseBody.access_token;
    console.log(responseBody['access_token'])
})

test('Order Invoice Api', {tag: '@orderDetails'}, async () => {
    let enterprise = 'LULULEMON_DE_ECOMM'
    let orderId = 'DEQ065448'
    let headers = {
        'Authorization' : `Bearer ${token}`
    }
    let response = await requestContext.post(`/prep-prc-api-order/api/orderinvoice/${enterprise}/${orderId}`,{
        params: {
            'Version':'v1.0'
        },
        headers: headers
    })
    let respBody = await response.json()
    console.log(respBody)
})
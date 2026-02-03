import { request, expect, test } from '@playwright/test'

test('APi test - reqres', {tag: '@apiTest'}, async() => {
    let requestContext = await request.newContext({baseURL: 'https://reqres.in'});
    let params = {
        "page": 2
    }
    let headers = {
        "x-api-key" : "reqres-free-v1"
    }
    let response = await requestContext.get('/api/users',{params: params,
        headers: headers
    })
    let data = await response.json()
    console.log(data) 
    // await response.dispose()
    console.log(await response.json()) 
})

let s = "https://example.com?name=varun&role=qa"
let params = s.split('?')[1].split('&')
let res = params.map(i => i.split('='))
console.log(res)
console.log(Object.fromEntries(res))
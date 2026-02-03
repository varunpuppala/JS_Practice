async function sleep(ms){
    await new Promise((resolve) => setTimeout(resolve,ms))
}
console.log('First')
await sleep(2000)
console.log('second')
let browserLaunchPromise = new Promise((resolve, reject) => {
    //setTimeout mimics the launch of browser taking 5 seconds
    setTimeout(() => {
        let isLaunched = false; // Simulate browser launch success or failure
        if (isLaunched) {
            resolve('Browser launched successfully');
        } else {
            reject('Browser launch failed');
        }
    }, 5000); // Simulate 5 seconds for browser to launch
});

//using .then() and .catch() on the promise
console.log('launching the browser'); // This will print first
browserLaunchPromise.then((response) => {
    console.log(response)
    console.log('browser launched'); // Print when browser launch completes
        
    // Perform additional tasks after the browser is launched
    console.log('Performing additional tasks after browser launch');
    // Example of further tasks
    console.log('Navigating to website...');
    console.log('Executing automated actions...');
})
.catch((error) => {
    console.log('Error occured while launching the browser')
    console.log(`Error : ${error}`)
})

//using async and await 
async function bowserLaunch() {
    console.log('launching the browser'); // This will print first
    try{
        let response = await browserLaunchPromise;
        console.log(response)
        console.log('browser launched'); // Print when browser launch completes
        
        // Perform additional tasks after the browser is launched
        console.log('Performing additional tasks after browser launch');
        // Example of further tasks
        console.log('Navigating to website...');
        console.log('Executing automated actions...');
    }
    catch(error){
        console.log('Error occured while launching the browser')
        console.log(`Error : ${error}`)
    }
}

await bowserLaunch()
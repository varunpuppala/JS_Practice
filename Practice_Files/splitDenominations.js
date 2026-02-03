function splitDenominations(amount, availableDens){
    let res = {}
    for(let i=availableDens.length-1; i>=0; i-- ){
        let x = Math.floor(amount/availableDens[i])
        res[availableDens[i]] = x
        amount%=availableDens[i]   
    }
    return res
}
console.log(splitDenominations(1750,[50,100,200,500]))

// function splitDenominations(amount, availableDens){
//     let temp = []
//     for(let i=availableDens.length-1; i>=0; i-- ){
//         let x = Math.floor(amount/availableDens[i])
//         temp.push([availableDens[i],x])
//         amount%=availableDens[i]   
//     }
//     return Object.fromEntries(temp)
// }
// console.log(splitDenominations(1750,[50,100,200,500]))
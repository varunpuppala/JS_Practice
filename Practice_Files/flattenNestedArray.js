let ar = [[1,2],[3,4,[5,[6]]],7,8]
function flatter(a){
    let res = []
    for(let i of a){
        Array.isArray(i) ? res = res.concat(flatter(i)) : res.push(i) ;
        // i instanceof Array == true ? res = res.concat(flatter(i)) : res.push(i);    //this or above way
    }
    return res
}
console.log(flatter(ar))
// in built method
console.log(ar.flat(3))

function flatten(arr){
    let res = []
    for(let i of arr){
    Array.isArray(i) ? res.push(...flatten(i)) : res.push(i)
    }
    return res
}
console.log(flatten(ar))


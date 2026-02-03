let ar = [1,4,7,2,5,9,3]
ar.splice(ar.indexOf(Math.max(...ar)),1)
console.log(Math.max(...ar))

//or
let ar1 = [1,4,7,2,5,9,3]
console.log(ar1.sort().at(-2))
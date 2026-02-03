let ar = [1,2,3,4,5,6]
let k = 2
for(let i=0; i<k; i++){
    ar.unshift(ar.pop())    //right to left
    ar.push(ar.shift())    //left to right
}
console.log(ar)
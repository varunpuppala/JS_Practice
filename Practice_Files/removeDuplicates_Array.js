let ar = [1,2,3,3,4,5,2,6]
let res = []
for(let i=0; i<ar.length; i++){
    if(res.indexOf(ar[i]) == -1){
        res.push(ar[i])
    }
}
console.log(res)

console.log([...(new Set(ar))])
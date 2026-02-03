let ar1 = [2,0,3,1,4,0,2,0,0,8,0]
// console.log(ar1.sort())     //simple
for(let i=0; i<ar1.length; i++){
    if(ar1.at(i) === 0){
        ar1.splice(i,1)
        ar1.unshift(0)
    }
}
console.log(ar1)

// let res = []
// for(let i=0; i<ar1.length; i++){
//     ar1[i]==0 ? res.unshift(0) : res.push(ar1[i])
// }
// console.log(res)
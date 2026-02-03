let ar = [1,2,3,4,5,6,7]
console.log(Math.max(...ar))

let max = ar[0]
for(let i of ar){
    if(max < i){
        max = i
    }
}
console.log(max)
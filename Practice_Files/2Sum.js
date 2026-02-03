let a = [1,2,3,4,5,6,7,8,9]
let sum = 10
let res = []
for(let i=0; i<a.length; i++){
    for(let j=0; j<a.length; j++){
        if(a[i]+a[j] == sum){
            res.push([a[i], a[j]])
        }
    }
}
console.log(res)
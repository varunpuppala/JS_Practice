let str = 'aaabbccccdeeef'
let res = {}
for(let i of str){
    if(res[i] != undefined){
        res[i] += 1
    }
    else{
        res[i] = 1
    }
}
console.log(Object.keys(res)[Object.values(res).indexOf(1)])

let str1 = 'aaabbccccdeeef'
let res1 = {}
for(let i of str1){
    Object.keys(res1).includes(i) ? res1[i]+=1 : res1[i] = 1
}
console.log(Object.keys(res1)[Object.values(res1).indexOf(1)])
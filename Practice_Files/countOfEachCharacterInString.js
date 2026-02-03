let str = 'aaabbccccdeeee'
let res = {}
for(let i=0; i<str.length; i++){
    if(res[str[i]] != undefined){
        res[str[i]] += 1
    }
    else{
        res[str[i]] =  1
    }
}
console.log(res)

let s = 'aaabbccccdeeee'
let res1 = {}
for(let i of s){
    if(res1[i] !== undefined){
        res1[i] += 1
    }
    else{
        res1[i] = 1
    }
}
console.log(res1)

//USING MAP
let str1 = 'aaabbccccdeeee'
let my = new Map()
for(let i=0; i<str1.length; i++){
    if(my.get(str1[i]) != undefined){
        my.set(str1[i], my.get(str1[i])+1)
    }
    else{
        my.set(str1[i], 1)
    }
}
console.log(my)
let str = 'aaabbcccdd'
let res = {}
let resStr = ''
for(let i=0; i<str.length; i++){
    if(res[str[i]] != undefined){
        res[str[i]] += 1
    }
    else{
        res[str[i]] =  1
    }
}
for(let i=0; i< Object.keys(res).length; i++){
    resStr+= Object.keys(res).at(i) + Object.values(res).at(i)
}
console.log(resStr)
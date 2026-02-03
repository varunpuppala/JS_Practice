// let str = 'Hello World'
// let res = ''
// for(let i=0; i<str.length; i++){
//     if('aeiou'.indexOf(str[i]) == -1){
//         res+=str[i]
//     }
// }
// console.log(res)

let str = 'Hello World'
let res = ''
for(let i=0; i<str.length; i++){
    if(!('aeiou'.includes(str[i]))){
        res+=str[i]
    }
}
console.log(res)

let str1 = 'Hello World'
console.log(str1.replace(/[aeiou]+/g,''))
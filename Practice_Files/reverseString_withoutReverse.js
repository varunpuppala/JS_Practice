// let str = 'hello world'
// let res = ''
// for(let i=0; i<str.length; i++){
//     res+=str.charAt(str.length-i-1)
// }
// console.log(res)

let str = 'hello world'
let res = ''
for(let i=0; i<str.length; i++){
    res+=str.at(-i-1)
}
console.log(res)
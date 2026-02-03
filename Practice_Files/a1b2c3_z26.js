let str = 'acbd'
let res = '';
for(let i=0; i<str.length; i++){
    res+=str.toLowerCase().charCodeAt(i)-96
}
console.log(res)
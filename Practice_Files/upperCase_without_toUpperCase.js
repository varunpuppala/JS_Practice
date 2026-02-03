let str = 'HeLlO wOrLd'
let res = '', res1 = ''
for(let i of str){
    let currentCharCode = i.charCodeAt(0)
    currentCharCode >= 97 && currentCharCode <= 122 ? res += String.fromCharCode(currentCharCode-32) : res += str[i];
    currentCharCode >= 65 && currentCharCode <= 90 ? res1 += String.fromCharCode(currentCharCode+32) : res1 += str[i];
}
console.log(res)
console.log(res1)
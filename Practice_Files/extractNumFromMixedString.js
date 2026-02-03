let str = '123A45B6D'
let res = ''
for(let i of str){
    isNaN(i) == false ? res+=i : ''
}
console.log(res)
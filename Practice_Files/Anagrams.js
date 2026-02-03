//Simpler
let str1 = 'listen'
let str2 = 'silent'

console.log(str1.split('').sort().join('') === str2.split('').sort().join('') ? 'Anagrams' : 'Not Anagrams')

// let res = false
// if(str1.length == str2.length){
//     for(let i=0; i<str1.length; i++){
//         if(count(str1,str1[i]) == count(str2,str1[i])){
//             res = true
//         }
//     }
// }
// console.log(res ? 'Anagrams' : 'Not Anagrams')
// function count(str, chr){
//     let c=0
//     for(let i of str){
//         if(i==chr){
//             c+=1
//         }
//     }
//     return c;
// }
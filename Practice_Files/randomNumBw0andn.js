// function random(n){
//     let res = 0
//     let loopCount = n%10
//     while(loopCount>=0){
//         let rand = (Math.floor(Math.random()*10))%2
//         res+=rand
//         loopCount-=1
//     }
//     let unitNum = Math.floor(Math.random()*10)
//     return (res*10)+unitNum <= n ? (res*10)+unitNum : n
// }
// console.log(random(44))

let num = 37
console.log(Math.floor(Math.random()*num))
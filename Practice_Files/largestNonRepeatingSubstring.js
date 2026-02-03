let str = 'ababcdaxyzb'
let ar = []
for(let i=0; i<str.length; i++){
    let temp = str.at(i)
    for(let j=i+1; j<str.length; j++){
        if(temp.indexOf(str[j]) == -1){
            temp+=str[j]
        }
        else{
            break;
        }
    }  
    ar.push(temp)
}
console.log(ar)
let lenArr = ar.map((i) => {return i.length})
let res = ar.filter((i) => {return i.length === Math.max(...lenArr)})
console.log(`Largest Non Repeating Substring(s) : ${res}`)

// let str = 'ababcdaxyzb'
// let ar = []
// for(let i=0; i<str.length; i++){
//     let a = str[i]
//     for(let j=i+1; j<str.length; j++){
//         if(!(a.includes(str[j]))){
//             a+=str[j]
//         } 
//         else{
//             break;
//         }
//     }
//     ar.push(a)
// }
// let lenArr = ar.map(i => i.length)
// let res = ar.filter(i => i.length == Math.max(...lenArr))
// console.log(res)
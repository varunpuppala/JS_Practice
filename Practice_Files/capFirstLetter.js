let s = "this is a test"
let x = s.split(' ')
for(let i=0; i<x.length; i++){
    let word = x.pop()
    x.unshift(word[0].toUpperCase()+word.slice(1))
}
console.log(x.join(' '))
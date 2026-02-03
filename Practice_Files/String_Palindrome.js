let str = 'racexar'
let res = false
for(let i=0; i<str.length/2; i++){
    if(str.at(i) == str.at(-1-i)){
        res = true
    }
    else{
        res = false
        break;
    }
}
console.log(res ? 'Palindrome' : 'Not Palindrome')
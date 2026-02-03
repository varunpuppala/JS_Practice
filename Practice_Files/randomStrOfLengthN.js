function randString(len){
    let res = ''
    for(let i=0; i<len; i++){
        res+=String.fromCharCode(97+(Math.random()*26))
    }
    return res;
}
console.log(randString(5))
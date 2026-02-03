let a1 = [1,2,3,4,5,4,3,2,1]
let res = false;
for(let i=0; i<a1.length/2; i++){
    console.log(a1.at(i),a1.at(-1-i))
    if(a1.at(i) === a1.at(-i-1)){
        res = true
    }
    else {
        res = false
        break;
    }
}
console.log(res)
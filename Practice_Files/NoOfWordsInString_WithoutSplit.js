let str = " first second third fourth fifth sixth "
let count = 0
for(let i of str.trim()){
    i == ' ' ? count+=1 : count+=0
}
console.log(count+1)
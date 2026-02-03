function format(x){
    return x.toUpperCase().trim();
}
function greet(name, format){
    return `Hello Mr.${format(name)}`
}
console.log(greet(' varun    ', format))
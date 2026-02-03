let s = '0011100111111001111100001111'
let y = s.slice(s.indexOf('1'),s.lastIndexOf('1')+1)
let x = y.replace(/0+/g, '-').split('-')
console.log(String(Math.floor(Math.max(...x))).length)
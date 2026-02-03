const response = { name: 'Varun', age: 28,  };
const requiredKeys = ['name', 'age', 'email'];
let keys = Object.keys(response)
console.log(requiredKeys.every(i => keys.includes(i) ? true : false) ? 'yes' : 'no')
console.log(requiredKeys.every(i => keys.includes(i)) ? 'yes' : 'no')
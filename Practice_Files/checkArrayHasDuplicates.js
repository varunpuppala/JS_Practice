let a = [1,2,3,4,5,5]
console.log(a.length == (new Set(a)).size ? 'is unique' : 'has duplicates')
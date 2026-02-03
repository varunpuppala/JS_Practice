function sorter(ar){
    for(let i=0; i<ar.length; i++){
        for(let j=0; j<ar.length; j++){
            let temp;
            if(ar[j] > ar[j+1]){
                temp = ar[j]
                ar[j] = ar[j+1]
                ar[j+1] = temp
            }
        }
    }
    return ar
}
console.log(sorter([5,4,3,2,1]))
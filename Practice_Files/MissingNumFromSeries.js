let nums = [6,4,9,1,3,2,7,5]
let temp = []
for(let i=0; i<nums.length; i++){
    if(nums.indexOf(nums.at(i)+1) === -1){
        temp.push(nums.at(i))
    }
}
console.log(Math.min(...temp)+1)
console.log(temp.at(0) < temp.at(1) ? temp.at(0)+1 : temp.at(1)+1)

//checking the index of the item i+1, if -1 it is not present, then pushing current ith item into temp array
//temp array would contain the number before the missing item and the last item
//we need to print the min of temp array because the item after it is the missing one in the series
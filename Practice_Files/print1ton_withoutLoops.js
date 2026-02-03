function numPrint(curNum, lastNum){
    if(curNum < lastNum){
        console.log(curNum);
        curNum++;
        numPrint(curNum, lastNum)
    }
}
numPrint(1,20)

function loop(cur,next){
    if(cur<next){   
        console.log(cur)
        loop(cur+1, next)
    }
}
loop(1,10)
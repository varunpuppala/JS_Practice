let s = '001110011001111100'
let res = []
for(let i=0; i<s.length; i++){
    if(s[i] == '1'){
        let temp = s[i]
        for(let j=i+1; j<s.length; j++){
            if(s[j] == '1'){
                temp+=1
            }
            else{
                i=j+1
                break
            }
        }
        res.push(temp)
    }
}
console.log(typeof Math.max(...res))
console.log(String(Math.max(...res)).length)

// companyName
// `(//table[@id="customers"]/tbody/tr/td[text()="${companyName}"]/following-sibling::td)[1]`
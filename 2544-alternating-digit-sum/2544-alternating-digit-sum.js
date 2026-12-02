/**
 * @param {number} n
 * @return {number}
 */
var alternateDigitSum = function(n) {
    let num  = n.toString();
    let sum = 0;

    for(let i = 0; i <num.length; i++){
        let digit =Number(num[i]);

        if(i % 2 ===0){
            sum += digit;
        }else{
            sum -= digit;
        }
           
    }
    return sum;
};
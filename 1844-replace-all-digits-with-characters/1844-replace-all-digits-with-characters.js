/**
 * @param {string} s
 * @return {string}
 */
var replaceDigits = function(s) {
     let arr = s.split("");

    for (let i = 1; i < arr.length; i += 2) {

        let char = arr[i - 1];
        let digit = Number(arr[i]);

        let shiftedChar = String.fromCharCode(
            char.charCodeAt(0) + digit
        );

        arr[i] = shiftedChar;
    }
    
    return arr.join("");
};
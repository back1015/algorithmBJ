var fs = require("fs");
var input = fs.readFileSync("input.in").toString();

const filterInput = parseInt(input);

/*

if(value % 4 이 몫이 0 그리고 value % 100 이 몫이 0아 아니고 value % 400 몫이 0 이라면) => if((ture && ture) || true)
*/
function solution(value) {
    if ((value % 4 === 0 && value % 100 !== 0) || value % 400 == 0) {
        console.log("1");
    } else {
        console.log("0");
    }
}

solution(filterInput);

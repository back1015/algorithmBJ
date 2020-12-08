var fs = require("fs");
var input = fs.readFileSync("input.in").toString().split(" ");
var inp1 = parseInt(input[0]);
var inp2 = parseInt(input[1]);

let result = "";

if (inp1 > inp2) {
    result += `>`;
} else if (inp1 < inp2) {
    result += `<`;
} else {
    result += `==`;
}

console.log(result);

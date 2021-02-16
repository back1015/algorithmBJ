var fs = require("fs");
var input = fs.readFileSync("input.in").toString().split(" ");
var a = parseInt(input[0]);

let result = 0;
for (let i = 1; i <= a; i++) {
    result += i;
}

console.log(result);

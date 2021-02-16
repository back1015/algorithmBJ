var fs = require("fs");
var input = fs.readFileSync("input.in").toString().split(" ");
var a = parseInt(input[0]);

let result = "";
for (let i = 0; i < a; i++) {
    for (let v = 0; v < a - i - 1; v++) {
        result += "1";
    }
    for (let c = 0; c <= i; c++) {
        result += "*";
    }
    result += "\n";
}

console.log(result);

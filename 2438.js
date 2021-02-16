var fs = require("fs");
var input = fs.readFileSync("input.in").toString().split(" ");
var a = parseInt(input[0]);

let result = "";
for (let i = 0; i < a; i++) {
    for (let v = 0; v <= i; v++) {
        result += "*";
    }
    result += "\n";
}

console.log(result);

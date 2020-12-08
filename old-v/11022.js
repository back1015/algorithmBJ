var fs = require("fs");
var input = fs.readFileSync("input.in").toString().split("\n");

let inputLength = Number(input[0]);
let numbers = [];

let result = "";

for (let i = 1; i <= inputLength; i++) {
    numbers.push(input[i].split(" "));
}

for (let i = 0; i < inputLength; i++) {
    let input01 = Number(numbers[i][0]);
    let input02 = Number(numbers[i][1]);

    result += `Case #${i + 1}: ${input01} + ${input02} = ${input01 + input02}\n`;
}

console.log(result);

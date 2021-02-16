const fs = require("fs");
let input = Number(require("fs").readFileSync("input.in").toString());
let num = input;
let sum;
let i = 0;

while (true) {
    i++;
    sum = Math.floor(num / 10) + (num % 10);
    num = (num % 10) * 10 + (sum % 10);
    if (input === sum) {
        break;
    }
}

console.log(i);

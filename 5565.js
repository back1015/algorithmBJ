const fs = require("fs");
const input = fs.readFileSync("./dev/stdin").toString().trim().split("\n");
const data = input.map(Number);
const total = data.shift();
const result = data.reduce(function add(sum, cur) {
    return sum + cur;
}, 0);

console.log(total - result);

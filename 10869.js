var fs = require("fs");
let input = fs.readFileSync("input.in").toString().split(" ");

const a = Number(input[0]);
const b = Number(input[1]);

console.log(`${a + b}
${a - b}
${a * b}
${Math.floor(a / b)}
${a % b}`);

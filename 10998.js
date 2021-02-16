const fs = require("fs");
const input = fs.readFileSync("input.in").toString();

const data = input.split(" ").map(Number);

console.log(data[0] * data[1]);

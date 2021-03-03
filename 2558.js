const fs = require("fs");
const line = fs.readFileSync("./dev/stdin").toString().trim().split("\n").map(Number);

console.log(line[0] + line[1]);

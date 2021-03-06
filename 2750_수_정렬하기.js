const fs = require("fs");
const line = fs.readFileSync("./dev/stdin").toString().trim().split("\n");
const leng = line.shift();

const input = line.sort((a, b) => a - b);
const set = new Set(input);
const result = [...set];

for (let i = 0; i < leng; i++) {
    console.log(result[i]);
}

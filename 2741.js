const fs = require("fs");
const input = fs.readFileSync("sample.in").toString();

const N = parseInt(input);

const result = [];
for (let i = 0; i < N; i++) {
    result.push(i + 1);
}

console.log(result.join("\n"));

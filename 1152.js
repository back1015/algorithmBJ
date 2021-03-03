const fs = require("fs");
const line = fs.readFileSync("./dev/stdin").toString();
const input = line.trim().split(" ");

let count = 0;

for (let i = 0; i < input.length; i++) {
    if (input[i] !== "") {
        count++;
    }
}

console.log(count);

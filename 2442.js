const fs = require("fs");
const line = fs.readFileSync("input.in").toString();
const N = parseInt(line, 10);

for (let i = 0; i < N; i++) {
    for (let j = 0; j < 2 * N - 1; j++) {}
}

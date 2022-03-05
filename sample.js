const fs = require("fs");
const line = fs.readFileSync("/dev/stdin").toString();

function filterInput() {
    const input = line.trim().split("\n");
    const data = input.map((numbers) => numbers.split(" ").map(Number));
    const N = data.shift();
    return { N, data };
}

function solution() {
    const { N, data } = filterInput();
}

solution();

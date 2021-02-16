var fs = require("fs");
var line = fs.readFileSync("input.in").toString();

function filterInput() {
    let input = line.trim().split("\n");
    let N = input.shift();
    let data = input.toString().split(" ").map(Number);

    return { N, data };
}

const { N, data } = filterInput();
const max_number = data.reduce((a, b) => Math.max(a, b));
console.log(`MAX NUMBER ==> ${max_number}`);

// 점수/M*100
// 각각 점수
let total = 0;
for (let i = 0; i < N; i++) {
    console.log("결과값", (data[i] / max_number) * 100);
    total += (data[i] / max_number) * 100;
}
let result = total / N;

console.log(result);

var fs = require("fs");
var line = fs.readFileSync("sample.in").toString();

function filterInput() {
    const input = line.trim().split("\n");
    const filter = input.map((numbers) => numbers.split(" ").map(Number));
    const firstInput = filter.shift();
    const data = filter[0];

    const N = firstInput[0];
    const X = firstInput[1];

    return { N, X, data };
}

function solution() {
    const { N, X, data } = filterInput();
    let result = [];
    for (let i = 0; i < N; i++) {
        if (data[i] < X) {
            result.push(data[i]);
        }
    }
    console.log(result.join(" "));
}

solution();

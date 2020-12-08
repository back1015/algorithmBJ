var fs = require("fs");
var input = fs.readFileSync("input.in").toString();

function filterInput() {
    const row = input.split("\n");
    const data = row.map((v) => v.split(" ").map(Number));
    const idx = parseInt(input[0]);

    return { idx, data };
}

function solution() {
    const { idx, data } = filterInput();
    let total = 0;
    for (let i = 1; i <= idx; i++) {
        total += data[i][1] % data[i][0];
    }

    console.log(data);
    console.log(total);
}

solution();

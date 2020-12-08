/*
틀린 코드
 */

var fs = require("fs");
var input = fs.readFileSync("input.in").toString();

function filterInput() {
    let row = input.split("\n");
    let data = row.map((v) => v.split(" ").map(Number));
    // let idx = Number(input[0]);
    let idx = data.shift();

    return { idx, data };
}

function solution() {
    let { idx, data } = filterInput();
    let total = 0;
    for (let i = 0; i < idx; i++) {
        total += data[i][1] % data[i][0];
    }
    console.log(total);
}

solution();

var fs = require("fs");
var line = fs.readFileSync("/dev/stdin").toString();

function filterInput() {
    const input = line.trim().split("\n");
    const data = input.map(Number);
    const len = data.length;

    return { len, data };
}

function solution() {
    const { len, data } = filterInput();
    let result = [];
    for (let i = 0; i < len; i++) {
        result.push(data[i] % 42);
    }

    let diffNum = [];
    result.forEach((num) => {
        if (diffNum.indexOf(num) === -1) {
            diffNum.push(num);
        }
    });

    console.log(diffNum.length);
}
solution();

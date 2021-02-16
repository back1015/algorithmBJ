var fs = require("fs");
var line = fs.readFileSync("input.in").toString();

// 1. input 받은 값을 첫번째는 gandal 두번재는 sauron 분류
// 2. 전투 갯수 (T)로 활용해서 다차원 배열로 해야될듯한데..

const gandal = [1, 2, 3, 3, 4, 10];
const sauron = [1, 2, 2, 2, 3, 5, 10];

function filterInput() {
    let input = line.trim().split("\n");
    let T = input.shift();
    var cnt = Math.floor(input.length / 2);
    let data = [];
    for (let i = 0; i <= cnt; i++) {
        data.push(input.splice(0, 2));
    }
    data.pop();
    return { T, data };
}

function solution() {
    const { T, data } = filterInput();

    for (let i = 0; i < T; i++) {
        console.log("간달프" + i, data[i][0].split(" ").map(Number));
        console.log("사우론" + i, data[i][1].split(" ").map(Number));
    }
}

solution();

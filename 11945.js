const fs = require("fs");
const line = fs.readFileSync("./dev/stdin").toString().replace(/\r/g, "");
const input = line.trim().split("\n");
const filterData = input.shift().split(" ").map(Number);
const N = filterData[0];
const M = filterData[1];
const result = [];

for (let i = 0; i < N; i++) {
    // M이 0인 케이스가 있긴 때문에 0일 경우 break 로 for 문 빠져나오기
    if (M === 0) {
        break;
    }
    result.push(...input[i]);
    result.reverse();
    console.log(result.slice(0, M).join(""));
}

const fs = require("fs");
const input = fs.readFileSync("./dev/stdin").toString().trim().split(" ").map(Number);
let result = input;
// 버블정렬 방식으로...
for (let i = 0; i < result.length - 1; i++) {
    for (let j = 0; j < result.length - i; j++) {
        if (result[j] > result[j + 1]) {
            let temp = result[j];
            result[j] = result[j + 1];
            result[j + 1] = temp;
            console.log(result.join(" "));
        }
    }
}

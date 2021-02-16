/**
 * 여기서 핵심은 배열을 다차원으로 만들지 않아도 되는거다..
 * 왜 맨날 작업하면서 다차월 배열을 만들려고 할까?
 */
let fs = require("fs");
let input = fs.readFileSync("input.in").toString().split("\n");
let len_n = Number(input[0]);

for (let i = 1; i <= len_n; i++) {
    let cnt = 0;
    let result = 0;

    for (let x = 0; x < input[i].length; x++) {
        if (input[i][x] === "O") {
            cnt++;
        } else {
            cnt = 0;
        }
        result += cnt;
    }
    console.log(result);
}

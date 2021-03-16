const fs = require("fs");
const line = fs.readFileSync("./dev/stdin").toString().trim().split("\n");
const input = line.map((value) => value.split(" "));
const S = parseInt(input.shift());

/**
 * 1. data length 에 따른 for문
 * 2.
 */
let result = [];
for (let i = 0; i < S; i++) {
    const R = parseInt(input[i][0]);
    const input_arr = input[i][1].toString().split("");
    for (let j = 0; j < input_arr.length; j++) {
        for (let k = 0; k < R; k++) {
            result += input_arr[j];
        }
    }
    result += "\n";
}
console.log(result);

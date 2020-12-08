var fs = require("fs");
var input = fs.readFileSync("input.in").toString().split("\n");
var firstIndex = input[0];

const newArray = input[1]
    .toString()
    .split(" ")
    .map((arr) => parseInt(arr));

/*
let incre = 0;
let total = 0;
for (i 초기 값은 0 이고 firstIndex에 따라 순회) {
    if (배열[i] 이 1과 동일하다면) {
        incre++; // incre 증가
        total // 할당 += incre 증가 한 값;
    } else {

        incre = 0; // 1이 아니라면 incre 초기 0 할당
    }
}

console.log(total);

*/

let incre = 0;
let total = 0;
for (let i = 0; i < firstIndex; i++) {
    if (newArray[i] === 1) {
        incre++;
        total += incre;
    } else {
        incre = 0;
    }
}

console.log(total);

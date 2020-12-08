var fs = require("fs");
var input = fs.readFileSync("input.in").toString().split("\n");
// 한줄일때
// let input = fs.readFileSync('/dev/stdin').toString().split(' ');
// let input = fs.readFileSync("/dev/stdin").toString().split(" ");
//원본
// let input = fs.readFileSync("/dev/stdin").toString().split("\n");
let numbers = [];

for (let i = 0; i < input.length; i++) {
    if (input[i] !== "") {
        numbers.push(input[i].split(" "));
    }
}

let Q1 = 0;
let Q2 = 0;
let Q3 = 0;
let Q4 = 0;
let AXIS = 0;

for (let i = 0; i < numbers.length; i++) {
    let input_1 = Number(numbers[i][0]);
    let input_2 = Number(numbers[i][1]);

    if (input_1 === 0 || input_2 === 0) {
        AXIS++;
    } else if (input_1 > 0 && input_2 > 0) {
        Q1++;
    } else if (input_1 < 0 && input_2 > 0) {
        Q2++;
    } else if (input_1 < 0 && input_2 < 0) {
        Q3++;
    } else if (input_1 > 0 && input_2 < 0) {
        Q4++;
    }
}
console.log(`Q1: ${Q1}`);
console.log(`Q2: ${Q2}`);
console.log(`Q3: ${Q3}`);
console.log(`Q4: ${Q4}`);
console.log(`AXIS: ${AXIS}`);

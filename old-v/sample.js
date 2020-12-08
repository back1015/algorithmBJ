var fs = require("fs");
var input = fs.readFileSync("input.in").toString().split("\n");
let numbers = [];

for (let i = 0; i < input.length; i++) {
    if (input[i] !== "") {
        numbers.push(input[i].split(" "));
    }
}

for (let i = 0; i < numbers.length; i++) {
    let input_1 = Number(numbers[i][0]);
    let input_2 = Number(numbers[i][1]);
}

// 한줄일때
// let input = fs.readFileSync('/dev/stdin').toString().split(' ');
//원본
// let input = fs.readFileSync("/dev/stdin").toString().split("\n");

/*
var fs = require("fs");
var input = fs.readFileSync("/dev/stdin").toString().split(" ");
var a = parseInt(input[0]);
var b = parseInt(input[1]);
console.log(a + b);
*/

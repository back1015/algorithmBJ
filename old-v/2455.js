var fs = require("fs");
var input = fs.readFileSync("input.in").toString().split("\n");

let number = [];

for (let data = 0; data < input.length; data++) {
    number.push(input[data].split(" ").map((num) => parseInt(num)));
}

let curr = 0;
let total = 0;

for (let i = 0; i < input.length; i++) {
    curr += number[i][1];
    curr -= number[i][0];
    total = Math.max(total, curr);
}

console.log(total);



/*
var fs = require("fs");
var input = fs.readFileSync("/dev/stdin").toString().split("\n");

var number = [];

for (let data = 0; data < input.length; data++) {
    number.push(input[data].split(" ").map((num) => parseInt(num)));
}

var total = 0;
var curr = 0;

number.map((item) => {
    var [a, b] = item;
    curr += b;
    curr -= a;
    total = Math.max(total, curr);
});

console.log(total);

/*
number.map((item) => {
    const [a, b] = 배열의 [0 , 1]를 비구조화 할당
    curr += b를 합한다;
    curr -= a를 빼준다;
    total = Math.max로 높은 값을 구함(total, curr);
});
*/
;
*/

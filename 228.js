var fs = require("fs");
let input = fs.readFileSync("input.in").toString().split("\n");

let numbers = [];

for (let i = 1; i < input.length; i++) {
    if (input[i] !== "") {
        numbers.push(input[i].split(" "));
    }
}
let Y = 0;
let M = 0;

/*

for (j의 초기값은 0 이고 numbers[0].length만큼 증가) {
    let num = Number(numbers[0][j]);

    입력값에서 30으로 나누어 떨어진 값 * 10원 + 기본 10원
    Y += 입력값 / 30 * 10 + 10;

    입력값에 60으로 나누어 떨어진 값 * 15원 + 기본 15원
    M += 입력값 / 60 * 15 + 15;
}

if (Y 와 M이 동일할 때) {
    console.log(`Y M ${Y}`);
} else if (Y가 M보다 작을때) {
    console.log(`Y ${Y}`);
} else {
    console.log(`M ${M}`);
}
*/

for (let j = 0; j < numbers[0].length; j++) {
    let num = Number(numbers[0][j]);
    Y += Math.floor(num / 30) * 10 + 10;
    M += Math.floor(num / 60) * 15 + 15;
}
if (Y === M) {
    console.log(`Y M ${Y}`);
} else if (Y < M) {
    console.log(`Y ${Y}`);
} else {
    console.log(`M ${M}`);
}

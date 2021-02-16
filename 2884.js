var fs = require("fs");
var input = fs.readFileSync("input.in").toString().split(" ");

var input_1 = parseInt(input[0]);
var input_2 = parseInt(input[1]);

/*
let max = 모든 계산값의 max 값은 60설정;
let diff = 알람 45분 전 설정;
let hour = 결과값을 담기 위한 시의 초기값 0;
let min = 결과값을 담기 위한 분의 초기값 0;

const init = 모든 계산의 기본값은 max(60) - diff(45) + input_2;
if (기준값(init)이 max(60) 보다 적을 때) {
    if (만약 input_1 - 1 한 값이 0보다 적을 때) {
        hour(시간) += 시간(24) - 1;
        min(분) += 기준값(init) 그대로 할당;
    } else {
        hour(시간) += inpu_1에서 -1을 하고 할당.
        min(분) += 기준값(init)이 60를 넘지 않아서 그대로 할당;
    }
} else {
    hour(시간) += input_1값 그대로 할당;
    min(분) += 기준값(init)이 59가 넘으니 - max(60)값 남은 수 할당;
}
*/

let max = 60;
let diff = 45;
let hour = 0;
let min = 0;

const init = max - diff + input_2;
if (init < max) {
    if (input_1 - 1 < 0) {
        hour += 24 - 1;
        min += init;
    } else {
        hour += input_1 - 1;
        min += init;
    }
} else {
    hour += input_1;
    min += init - max;
}

console.log(`${hour} ${min}`);

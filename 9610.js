var fs = require("fs");
let input = fs.readFileSync("input.in").toString().split("\n");

let numbers = [];

// input 으로 받은 값들을 각각 체크 하기 위해 배열로 만든다.
for (let i = 0; i < input.length; i++) {
    if (input[i] !== "") {
        numbers.push(input[i].split(" "));
    }
}

/* 사분면의 값을 구하기전에
Q1 => + +
Q2 => - +
Q3 => - -
Q4 => + -
사분면 조건에 안맞으면 무조건 AXIS

let Q1 = 초기값 0;
let Q2 = 초기값 0;
let Q3 = 초기값 0;
let Q4 = 초기값 0;
let AXIS = 초기값 0;

for(let i = 0; i > numbers.length; i++) {

}

for (0 부터 numbers[] length 만큼 순회) {
    let input_1 = numbers 각 행의 배열에 첫번째 값;
    let input_2 = numbers 각 행의 배열에 두번째 값;

    if (input_1 또는 input_2 값 둘 중 하나라도 0일 때) {
        AXIS 값 증가;
    } else if (input_1이 0보다 크고 input_2가 0보다 클 때) {
        Q1 값 증가;
    } else if (input_1이 0보다 적고 input_2가 0보다 클 때) {
        Q2 값 증가;
    } else if (input_1이 0보다 적고 input_2가 0보다 적을 때) {
        Q3 값 증가;
    } else if (input_1이 0보다 크고 input_2가 0보다 적을 때) {
        Q4 값 증가;
    }
}

출력(`Q1: ${Q1}
Q2: ${Q2}
Q3: ${Q3}
Q4: ${Q4}
AXIS: ${AXIS}
`);
*/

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
console.log(`Q1: ${Q1}
Q2: ${Q2}
Q3: ${Q3}
Q4: ${Q4}
AXIS: ${AXIS}
`);

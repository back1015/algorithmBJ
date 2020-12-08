var fs = require("fs");
var input = fs.readFileSync("input.in").toString().split("\n");

let inp = Number(input[0]);

const a = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L"];
const b = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

/*
function solution(value) {
    let 십이지 계산(a_type) = (입력년도 + 9) % 12;
    let 십간 계산(b_type) = (입력년도 + 7) % 10;

    if (a_type과 b_type 모두 0일 경우) {

        // a_type, b_type 배열의 마지막 값들 할당
        console.log(`${a[a.length - 1]}${b[b.length - 1]}`);

    } else if (a_type이 0일 경우) {

        // a_type 마지막 배열, b_type은(배열의 index 시작은 0) 이므로 -1
        console.log(`${a[a.length - 1]}${b[b_type - 1]}`);

    } else if (b_type이 0일 경우) {

        // a_type은(배열의 index 시작은 0) 이므로 -1, b_type 마지막 배열
        console.log(`${a[a_type - 1]}${b[b.length - 1]}`);

    } else {

        // a_type, b_type은(배열의 index 시작은 0) 이므로 -1
        console.log(`${a[a_type - 1]}${b[b_type - 1]}`);
    }
}
*/

function solution(value) {
    let a_type = (value + 9) % 12;
    let b_type = (value + 7) % 10;

    if (a_type === 0 && b_type === 0) {
        console.log(`${a[a.length - 1]}${b[b.length - 1]} 실행1`);
    } else if (a_type === 0) {
        console.log(`${a[a.length - 1]}${b[b_type - 1]} 실행2`);
    } else if (b_type === 0) {
        console.log(`${a[a_type - 1]}${b[b.length - 1]} 실행3`);
    } else {
        console.log(`${a[a_type - 1]}${b[b_type - 1]} 실행4`);
    }
}

solution(inp);

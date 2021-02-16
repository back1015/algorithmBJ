var fs = require("fs");
let input = fs.readFileSync("input.in").toString().split("\n");

/*
let lowLength = 입력값을 갯수;
for (i 초기값은 1 이고 i 값은 lowLength 갯수에 따라 증가) {
    let total = 0;
    let score = 입력값은[i].split(" ");
    let arrayLen = score의 0번째 값;

    for (j 초기값은 0이고 j 는 arrayLen의 값에따라 증가) {
        total += score의 배열에 점수를 다 더하고 total에 담기;
    }

    let reverage = totMath.floor(total / arrayLen);
    let high = 0;
    for (x 의 초기값은 0이고 arrayLen의 값에 따라 증가) {
        if (만약 score[x]의 값이 reverage보다 크다면) {
            high증가;
        }
    }
    // (높은 점수 사람 / 배열에의 갯수 * 100).소수점 3개
    console.log(((high / arrayLen) * 100).toFixed(3));
}
 */
let lowLength = Number(input[0]);

for (let i = 1; i <= lowLength; i++) {
    let total = 0;
    let score = input[i].split(" ");
    let arrayLen = Number(score[0]);

    for (let j = 1; j <= arrayLen; j++) {
        total += Number(score[j]);
    }

    let reverage = Math.floor(total / arrayLen);
    let high = 0;
    for (let x = 1; x <= arrayLen; x++) {
        if (Number(score[x]) > reverage) {
            high++;
        }
    }

    console.log(((high / arrayLen) * 100).toFixed(3) + "%");
}

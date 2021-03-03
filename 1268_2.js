/*
1학년부터 5학년까지 지내오면서 한번이라도 같은 반이었던 사람이
가장 많은 학생을 임시 반장으로 정하려 한다.

반이 겹치는 학생수를 조사
가장 많이 겹치는 학생수 출력

첫 줄에 임시 반장으로 정해진 학생의 번호를 출력한다.
단, 임시 반장이 될 수 있는 학생이 여러 명인 경우에는
그 중 가장 작은 번호만 출력한다.
*/

const fs = require("fs");
const input = fs.readFileSync("./dev/stdin").toString().trim();
const grade = input.split("\n").map((item) => item.split(" "));
let CHECK = [];
let RESULT = {};

function dataFilter() {
    const N = grade.shift();
    const G = grade;
    return [N, G];
}

function solution() {
    const [N, G] = dataFilter();

    for (let i = 0; i < N; i++) {
        //학생수
        console.warn(`${i + 1}학년`);
        for (let j = 0; j < 5; j++) {
            //학년
            console.error(`${i + 1}학년 ${j + 1}번 학생--`, G[i][j]);

            for (let k = 0; k < N; k++) {
                //학년이 같고 반이 같으면
                if (G[i][j] === G[k][j] && i !== k) {
                    //console.log("jk", j, k);
                    console.error(i, j, k, G[k][j], G[i][j]);
                    CHECK.push(i); //겹치는 학생 배열에 담기
                    break;
                } else {
                    console.log(i, j, k, G[k][j], G[i][j]);
                }
            }
        }
    }
}

solution();
const captain = CHECK.sort((a, b) => a - b);
captain.forEach((item) => {
    RESULT[item] = (RESULT[item] || 0) + 1;
});

console.log("RESULT", captain);
console.log("RESULT", RESULT);

const arr = Object.keys(RESULT).map((key) => RESULT[key]);
const max = Math.max.apply(null, arr);

//console.log("KEY", Object.keys(RESULT));
const getKeys = Object.keys(RESULT);

let banjang = [];
for (let i = 0; i < getKeys.length; i++) {
    //console.log(i, RESULT[getKeys[i]] === max);

    if (RESULT[getKeys[i]] === max) {
        banjang.push(parseInt(getKeys[i]));
    }
}

console.log(Math.min.apply(null, banjang));

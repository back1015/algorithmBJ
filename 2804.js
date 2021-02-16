const fs = require("fs");
const line = fs.readFileSync("./in/2804.in").toString();

function filterInput() {
    const input = line.trim().split(" ");
    const basic = input[0];
    const N = input[0].toString().split("");
    const M = input[1].toString().split("");
    return { N, M };
}

/**
 * A = BANANA,
 * B = PIDZAMA
 * A 문자열에 B와 동일한 'A'가 처음 시작되는 index = 2 =>>> B의 문자들은 2열에 출력
 * B 문자열에 A가 동일하게 시작한 index = 5 =>>> (PIDZAMA)이므로 A문자열을 index 5에서 출력
 */

const { N, M } = filterInput();
function implement() {
    for (let i = 0; i < N.length; i++) {
        for (let j = 0; j < M.length; j++) {
            if (N[i] === M[j]) {
                outPutSolution(i, j);
                return false;
            }
        }
    }
}
function outPutSolution(a, b) {
    const result = Array.from(Array(M.length), () => Array(N.length).fill("."));
    for (let i = 0; i < M.length; i++) {
        for (let j = 0; j < N.length; j++) {
            if (i === b) {
                result[i] = N;
                break;
            }
            if (j == a) {
                result[i][j] = M[i];
            }
        }
    }
    for (let k = 0; k < M.length; k++) {
        console.log(result[k].join(""));
    }
}
implement();

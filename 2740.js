const fs = require("fs");
const line = fs.readFileSync("./dev/stdin").toString().trim().split("\n");
const input = line.map((num) => num.split(" ").map(Number));

/**
 * 첫째 줄에 행렬 A의 크기 N 과 M이 주어진다.
 * 둘째 줄부터 N개의 줄에 행렬 A의 원소 M개가 순서대로 주어진다.
 * 그 다음 줄에는 행렬 B의 크기 M과 K가 주어진다.
 * 이어서 M개의 줄에 행렬 B의 원소 K개가 차례대로 주어진다.
 * N과 M, 그리고 K는 100보다 작거나 같고,
 * 행렬의 원소는 절댓값이 100보다 작거나 같은 정수이다.
 *
 * (3 x 2) X (2 x 3) ==> 2 * 3
 * [1 2]
 *            [ -1 -2 0 ]
 * [3 4]  *
 *            [0 0 3]
 * [5 6]
 */

// 3 * 2 배열 정리
const firstIdx = input.shift();
const N = firstIdx[0];
const M = firstIdx[1];
const firstData = input.splice(0, N);
const secondIdx = input.shift();
const K = secondIdx[1];
const secondData = input.splice(0, M);
function solution() {
    let result = Array.from(Array(N), () => Array(K).fill(0));
    for (let n = 0; n < N; n++) {
        for (let k = 0; k < K; k++) {
            for (let m = 0; m < M; m++) {
                /* console.log(
                    firstData[n][m],
                    "*",
                    secondData[m][k],
                    ">>>>",
                    firstData[n][m] * secondData[m][k]
                ); */
                result[n][k] += firstData[n][m] * secondData[m][k];
            }
        }
    }
    for (let z = 0; z < result.length; z++) {
        console.log(result[z].join(" "));
    }
}

solution();

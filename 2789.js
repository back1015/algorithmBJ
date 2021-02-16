const fs = require("fs");
const line = fs.readFileSync("./in/2789.in").toString();
const sample = "CAMBRIDGE";

function result_boj() {
    const input = line.trim().split("");
    const compare = sample.trim().split("");

    solution(input, compare);
}

function solution(input, compare) {
    const input_len = input.length;
    const compare_len = compare.length;
    const result = input;
    // CAMBRIDGE 단어 만큼 순회해서 input의 체크 해보자
    for (let i = 0; i < compare_len; i++) {
        // for input 단어 마다 체크
        for (let j = 0; j < input_len; j++) {
            // if data !== compare 맞지 않는 애들만 result push
            if (compare[i] === result[j]) {
                delete result[j];
            }
        }
    }
    console.log(result.join(""));
}

result_boj();

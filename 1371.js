var fs = require("fs");
var input = fs
    .readFileSync("input.in")
    .toString()
    .replace(/\n/g, "")
    .replace(/ /gi, "")
    .split("")
    .sort();

console.log(input);

let count = input.reduce((result, cur) => {
    if (cur in result) {
        result[cur]++;
    } else {
        result[cur] = 1;
    }
    return result;
}, {});

let max = 0;
let sampleArray = [];
for (const [key, value] of Object.entries(count)) {
    if (max < value) {
        max = value;
    }
}

for (const [key, value] of Object.entries(count)) {
    if (max === value) {
        sampleArray.push(key);
    }
}
console.log(sampleArray.join(""));

// 1. object 값 중에 Max 을 찾는다.
// 2. Max 기준으로 키값들을 뽑는다.
// 3. 알파벳순으로 공백 없이 출력

// 문자열은 점수 배열로 만든 후
// 만든 배열을 전체로 순회 하면서 A~Z(26 개) 각각(?) 배열로 카운팅 한다.
// a~z의 배열롤 각각 갯수를 할당하고.. 그 할당한 값으로 최대 알파벳을 찾는다.
/* for (let i = 0; i < result.length; i++) {
    console.log(result[i]);
} */

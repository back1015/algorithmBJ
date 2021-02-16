var fs = require("fs");
var line = fs.readFileSync("input.in").toString();

// 1. 입력값 + 뒤집힌 값 = 앞수와 끝수가 동일한 값 이면 YES 아니면 NO
// 2. 입력값 구하기 , 뒤집힌 값 구하기
// 3. 위의 값에 첫 번째 값 마지막 값 비교
function filterInput() {
    const input = line.trim().split("\n");
    const data = input.map(Number);
    const reversed = input.map((number) => Number(number.split("").reverse().join("")));
    const N = data.shift();
    reversed.shift();

    return { N, data, reversed };
}
filterInput();
function solution() {
    const { N, data, reversed } = filterInput();

    let total = [];
    for (let i = 0; i < N; i++) {
        let result = data[i] + reversed[i];
        total[i] = result.toString().split("");

        const leng = Math.floor(total[i].length / 2);
        let count = 0;

        console.log(`total ===> ${total}`);

        for (let j = 0; j < leng; j++) {
            const firstIndex = total[i][j];
            const lastIndex = total[i][total[i].length - j - 1];

            if (firstIndex === lastIndex) {
                count += 1;
            }

            console.log(`firstIndex : ${firstIndex} ==== lastIndex : ${lastIndex}`);
        }
        const sum = leng === count ? "YES" : "NO";
        console.log(sum);
    }
}

solution();

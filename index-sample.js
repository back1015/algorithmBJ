const fs = require("fs");
const input = fs.readFileSync("input.in").toString();

function dataFilter() {
    const splitLine = input.split("\n");
    const printLineCount = splitLine.shift();

    console.log(splitLine);

    // const originNum = splitLine.map((item) =>
    //   parseInt(item.split("").join(""), 10)
    // );

    const originNum = splitLine.map((item) => parseInt(item, 10));
    const reverseNum = splitLine.map((item) => parseInt(item.split("").reverse().join(""), 10));

    let sum = [];
    for (let i = 0; i < printLineCount; i++) {
        sum.push(originNum[i] + reverseNum[i]);
    }
    return [printLineCount, sum];
}

function solution() {
    const [printLineCount, sum] = dataFilter();
    const diff = sum
        .toString()
        .split(",")
        .map((item) => item.split("").map((num) => num));

    console.log(diff);
    for (let j = 0; j < printLineCount; j++) {
        let count = 0;
        const loop = Math.floor(diff[j].length / 2);

        console.log(diff[j].length);

        for (let k = 0; k < loop; k++) {
            const lastIndex = diff[j].length - k - 1;
            const a1 = diff[j][k];
            const a2 = diff[j][lastIndex];

            if (a1 === a2) {
                count += 1;
            }
        }

        const result = loop === count ? "YES" : "NO";
        console.log(result);
    }
}

solution();

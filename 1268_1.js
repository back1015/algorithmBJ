const fs = require("fs");
const line = fs.readFileSync("./dev/stdin").toString();
const input = line.toString().trim().split("\n");
console.log("start =============================>");

function dataProcess() {
    // const fs = require("fs");
    // const input = fs.readFileSync("/dev/stdin").toString().trim().split("\n");

    let N = parseInt(input.shift(), 10);
    let data = input.map((str) =>
        str
            .trim()
            .split(" ")
            .map((str) => parseInt(str, 10))
    );

    return [N, data];
}

function solution() {
    let [N, data] = dataProcess();
    //console.log(N, data);

    let student = new Array(N).fill(0);
    //console.log("학생 빈배열", student);
    const SCHOOL_YEAR = 5;

    for (let i = 0; i < N; i++) {
        for (let j = 0; j < SCHOOL_YEAR; j++) {
            for (let k = 0; k < N; k++) {
                if (data[i][j] === data[k][j] && i !== k) {
                    student[i] += 1;
                    break;
                }
            }
        }
    }
    console.log("count", student);

    let max = student.reduce((acc, cur) => {
        return acc > cur ? acc : cur;
    });
    //console.log(student.findIndex((alphabet) => alphabet === max));
    //console.log(max);
    console.log(student.indexOf(max) + 1);
}

solution();

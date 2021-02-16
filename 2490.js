var fs = require("fs");
var input = fs.readFileSync("input.in").toString().replace(/\r/g, "").split("\n");

number = [];
for (let i = 0; i < input.length; i++) {
    number.push(input[i].split(" ").map((v) => parseInt(v)));
}

for (let i = 0; i < input.length; i++) {
    value = 0;

    for (let v = 0; v < input[i].length; v++) {
        if (number[i][v] === 0) {
            value++;
        }
    }

    if (value === 1) {
        console.log("A");
    } else if (value === 2) {
        console.log("B");
    } else if (value === 3) {
        console.log("C");
    } else if (value === 4) {
        console.log("D");
    } else if (value === 0) {
        console.log("E");
    }
}

/*
function solution(inputData) {
    for (i는 인자로 받은 inputData 만큼 순회) {
        let value = 0;
        for (v는 4번만(도, 개, 걸, 육, 모)) {
            if (inputData[i][v]순회해서 match로 0이 맞으면 실행) {
                value++;
            }
        }
        if (0이 1개 일때(도)) {
            console.log("A");
        } else if (0이 2개 일때(개)) {
            console.log("B");
        } else if (0이 3개 일때(걸)) {
            console.log("C");
        } else if (0이 4개 일때(육)) {
            console.log("D");
        } else {
            console.log("E");
        }
    }
}
*/

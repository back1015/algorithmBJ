var fs = require("fs");
var line = fs.readFileSync("input.in").toString();

function filterInput() {
    let input = line.trim().split("\n");

    return { input };
}

function solution() {
    const { input } = filterInput();
    input.forEach((ele) => {
        if (ele !== "END") {
            console.log(ele.toString().split("").reverse().join(""));
        }
    });
}

solution();

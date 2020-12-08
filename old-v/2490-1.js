var fs = require("fs");
var input = fs.readFileSync("input.in").toString().replace(/\r/g, "").split("\n");

const result = input.map((v) => v.split(" "));

for (let i = 0; i < input.length; i++) {
    let value = 0;
    for (let v = 0; v < 4; v++) {
        if (result[i][v] === "0") {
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
    } else {
        console.log("E");
    }
}

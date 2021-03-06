const fs = require("fs");
const line = fs.readFileSync("./dev/stdin").toString().trim().split("\n");
const input = line.map((num) => num.split(" "));
const T = input.shift();

function gcd(a, b) {
    let tmp;
    let n;

    if (a < b) {
        tmp = a;
        a = b;
        b = tmp;
    }
    while (b !== 0) {
        n = a % b;
        a = b;
        b = n;
    }
    return parseInt(a);
}

function outPut() {
    for (let i = 0; i < T; i++) {
        const value = gcd(input[i][0], input[i][1]);
        if (value > 1) {
            console.log((input[i][0] * input[i][1]) / value);
        } else {
            console.log(input[i][0] * input[i][1]);
        }
    }
}

outPut();

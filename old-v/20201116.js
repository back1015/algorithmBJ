// 사분면

let x;
let y = 0;

let Q1 = 0;
let Q2 = 0;
let Q3 = 0;
let Q4 = 0;
let AXIS = 0;

console.log(x);

if (x === 0 || y === 0) {
    AXIS += 1;
} else if (x > 0 && y > 0) {
    Q1 += 1;
} else if (x < 0 && y > 0) {
    Q2 += 1;
} else if (x < 0 && y < 0) {
    Q3 += 1;
} else if (x > 0 && y < 0) {
    Q4 += 1;
}
console.log(`Q1: ${Q1}`);
console.log(`Q2: ${Q2}`);
console.log(`Q3: ${Q3}`);
console.log(`Q4: ${Q4}`);
console.log(`AXIS: ${AXIS}`);

/*
const readline = require("readline");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});
let input = [];
rl.on("line", function (line) {
    input = line.split(" ").map((el) => parseInt(el));
}).on("close", function () {
    let x = Number(input[0]);
    let y = Number(input[1]);

    let Q1 = 0;
    let Q2 = 0;
    let Q3 = 0;
    let Q4 = 0;
    let AXIS = 0;

    if (x === 0 || y === 0) {
        AXIS += 1;
    } else if (x > 0 && y > 0) {
        Q1 += 1;
    } else if (x < 0 && y > 0) {
        Q2 += 1;
    } else if (x < 0 && y < 0) {
        Q3 += 1;
    } else if (x > 0 && y < 0) {
        Q4 += 1;
    }

    console.log(`Q1: ${Q1}`);
    console.log(`Q2: ${Q2}`);
    console.log(`Q3: ${Q3}`);
    console.log(`Q4: ${Q4}`);
    console.log(`AXIS: ${AXIS}`);

    process.exit();
});
 */

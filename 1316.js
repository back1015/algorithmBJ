const fs = require("fs");
// trim 문자열의 좌우 공백을 제거한다.
const input = fs.readFileSync("./dev/1316.in").toString().trim().split("\n"); /*?*/
const N = input.shift(); /*?*/

// 임시로 일단 roop은 한번만 돌리도록....
for (let i = 0; i < 1; i++) {
    const stringArg = input[i].trim().split(""); /*?*/
    let count = 0;
    for (let j = 0; j < stringArg.length; j++) {
        console.log(i, j);
        console.log(stringArg[i] !== stringArg[j]);
    }
    console.log(count);
}

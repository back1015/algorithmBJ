const fs = require("fs");
const line = fs.readFileSync("./dev/10250.in").toString().trim().split("\n");
const t = Number(line.splice(0, 1));

for (let i = 0; i < t; i++) {
    const [h, w, n] = line[i].split(" ").map(Number);
    const division = Math.ceil(n / h); /*?*/
    let floor = n % h; /*?*/
    let roomNum = division < 10 ? `0${division}` : division;
    if (h * w >= n) {
        if (floor === 0) {
            console.log(`${h}${roomNum}`);
        } else {
            console.log(`${floor}${roomNum}`);
        }
    }
}

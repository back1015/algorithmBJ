const fs = require("fs");
const line = fs.readFileSync("./dev/stdin").toString().trim();
const input = parseInt(line);

let star = "";
for (var i = input; i >= 0; i--) {
    for (var j = 0; j <= i - 1; j++) {
        star += "*";
    }
    star += "\n";
}
console.log(star);

var fs = require("fs");
var input = fs.readFileSync("input.in").toString().split("\n");
var numbers = [];

for (var i = 0; i < input.length; i++) {
    if (input[i] !== "") {
        numbers.push(input[i].split(" "));
    }
}

var hour = Number(numbers[0][0]);
var min = Number(numbers[0][1]);
var sec = Number(numbers[0][2]);
var input = Number(numbers[1][0]);

var MAX_HOUR = 24;
var MAX_MIN_SEC = 60;

/*
const secInput = 현재초 + 입력초;
const _hour = Math.floor(minInput / MAX_MIN);
const _min = minInput % MAX_MIN;
if (현재초 + 입력초가 60 보다 크거나 같을 때) {
    현재초 += 입력초 % 60;
    현재분 += 현재초 + 입력초 / 60;
    if (현재초가 60과 같다면) {
        현재초 %= 60;
    }
    if (현재분이 60보다 크거나 같을 때) {
        if (현재 시 + 현재 분 24보다 크거나 같을 때) {
            현재시 += (입력초 / 60 * 60) % 24
        } else {
            현재 시 += 현재 분 / 60;
        }
        현재분 %= 60;
    }
} else {
    현재초 += 입력초
}
*/
const secInput = sec + input;
if (secInput >= MAX_MIN_SEC) {
    sec = secInput % MAX_MIN_SEC;
    min += Math.floor(secInput / MAX_MIN_SEC);
    hour = Math.floor(hour + min / MAX_MIN_SEC);
    if (sec === 60) {
        sec %= MAX_MIN_SEC;
    }
    if (min >= MAX_MIN_SEC) {
        if (hour + min >= MAX_HOUR) {
            hour = Math.floor(hour % 24);
        } else {
            hour += Math.floor(min / MAX_MIN_SEC);
        }
        min %= MAX_MIN_SEC;
    }
} else {
    sec += input;
}
console.log(hour, min, sec);

function humanReadable(seconds) {
    var pad = function (x) {
        return x < 10 ? "0" + x : x;
    };
    return (
        pad(Math.floor(seconds / (60 * 60)) % 24) +
        "시" +
        pad(Math.floor((seconds / 60) % 60)) +
        "분" +
        pad(seconds % 60) +
        "초"
    );
}
/*
const time = humanReadable(input);
console.log(time);
 */

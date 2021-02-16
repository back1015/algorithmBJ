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
var input = Number(numbers[1][0]);

var MAX_HOUR = 24;
var MAX_MIN = 60;
/*
const minInput = 현재분 + 입력분;
const _hour = Math.floor(현재분 + 입력분 / 60);
const _min = 현재분 + 입력분 % 60;
if (현재분과 입력분이 60보다 크거나 같으면) {
    min = 현재분 + 입력분 % 60;
} else {
    min = 현재분 + 입력분;
}

if (현재시 + _hour 가 24시 보다 크거나 같으면) {
    hour = (현재시 + _hour) % 60;
} else {
    hour += _hour;
}
*/
const minInput = min + input;
const _hour = Math.floor(minInput / MAX_MIN);
const _min = minInput % MAX_MIN;

if (minInput >= MAX_MIN) {
    min = _min;
} else {
    min = minInput;
}

if (hour + _hour >= MAX_HOUR) {
    hour = (hour + _hour) % MAX_HOUR;
} else {
    hour += _hour;
}

console.log(hour, min);

/*

16

나머지 40 */
/*
function humanReadable(seconds) {
    var pad = function (x) {
        return x < 10 ? "0" + x : x;
    };
    return (
        pad(Math.floor(seconds / (60 * 60)) % 24) +
        "시" +
        pad(Math.floor((seconds / 60) % 60)) +
        "분"
    );
}

const time = humanReadable(input);
console.log(time);
 */

var fs = require("fs");
var input = fs.readFileSync("input.in").toString().split("\n");
var numbers = [];

for (var i = 0; i < input.length; i++) {
    if (input[i] !== "") {
        numbers.push(input[i].split(" "));
    }
}

var input_1 = Number(numbers[0][0]);
var input_2 = Number(numbers[0][1]);
var input_3 = Number(numbers[0][2]);

var MAX_HOUR = 24;
var MAX_MIN_SEC = 60;
var hour = 0;
var min = 0;
var sec = 0;

var input_4 = Number(numbers[1][0]) ;
var input_4_1 = parseInt(input_4 / MAX_MIN_SEC);
var input_4_2 = input_4 % MAX_MIN_SEC;

var _sec = input_3 + input_4_2;
var _min = input_2 + input_4_1;
var _hour = input_1 + parseInt(_min / MAX_MIN_SEC);

if(_sec > 59) {
    sec = _sec - MAX_MIN_SEC;
    min = _min;
} else {
    sec = _sec;
    min = _min;
}
if(min > 59) {
    min = _min % MAX_MIN_SEC;
    if(_hour >= MAX_HOUR) {
        hour = _hour - MAX_HOUR;
    } else {
        hour = _hour;
    }
} else {
    if(_hour >= MAX_HOUR) {
        hour = _hour - MAX_HOUR;
    } else {
        hour = _hour;
    }
}
console.log((`${hour} ${min} ${sec}`));

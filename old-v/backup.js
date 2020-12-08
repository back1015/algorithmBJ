var fs = require("fs");
const { parse } = require('path');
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

// 입력된 ms => sec로 변환 하면서 필요한 input_4 나눈 값 과 나머지 값 2개를 설정
console.log('-------------------------------------------------');
console.log(`=> 현재 시간 ${input_1}시 : ${input_2}분 : ${input_3}초`);
// 각각의 시, 분, 초 초기값 세팅
var MAX_HOUR = 24;
var MAX_MIN_SEC = 60;
var hour = 0;
var min = 0;
var sec = 0;

var input_4 = Number(numbers[1][0]) ;
var input_4_1 = parseInt(input_4 / 60);
var input_4_2 = input_4 % 60;

var _sec = input_3 + input_4_2; // 현재 초 + 입력 받은 초 % 60 의 나머지 값
var _min = input_2 + input_4_1; // 현재 분 + 입력 받은 초 / 60 의 나눈 값
var _hour = input_1 + parseInt(_min / 60);
console.log('-------------------------------------------------');
console.log('=> input_4_1 나눈 값 : ', input_4_1, '분');
console.log('-------------------------------------------------');
console.log('=> input_4_2 나머지 값 : ', input_4_2, '초');
console.log('-------------------------------------------------');
console.log('-------------------------------------------------');
console.log('=> _hour 값 (입력 받은 값 + 전달 받은 _min % 60 나머지) : ', _hour, '시');
console.log('-------------------------------------------------');

// 시 분 초 따로 if을 작성한다
// 역순으로 초 -> 시 으로
// 초만 계산하지
if(_sec > 59) { // if(현재 초 + 입력 받은 초 % 60 의 나머지 값 이 59보다 크면 실행)
      // sec += 현재 초 + 입력 받은 초 % 60 의 나머지 값 - 60;
    sec = _sec - 60;
    min = _min;
} else {
    sec = _sec;
    min = _min;
}
if(min > 59) { // if(현재 분 + 입력 받은 초 % 나눈 값이 59 보다 크면 실행)
    min = _min % 60;
    if(_hour >= 24) {
        hour = _hour - 24;
    } else {
        hour = _hour;
    }
} else {
    if(_hour >= 24) {
        hour = _hour - 24;
    } else {
        hour = _hour;
    }
}

// console.log(hour +' : '+ min +' : '+ sec);
console.log((`${hour}시 ${min}분 ${sec}초`));


/*
var input_4 = 요리가 필요한 ms
var input_4_1 = 요리가 필요한 ms 에 MAX_MIN_SEC(60) 나눈 값
var input_4_2 = 요리가 필요한 ms 에 MAX_MIN_SEC(60) 나머지 값

var _sec = 현재 초 + input_4_2;
var _min = 현재 분 + input_4_1;
var _hour = parseInt(_min / MAX_MIN_SEC);

if(만약 _sec > 59) {
    // sec는 기존값 + 입력한 값 % 60 나머지 값 - 60 나머지 할당
    sec += _sec - 60;
    // _min = 기존에 있는 값 + 입력한 값 / 60 값 이 59보다 크면 실행
    if(_min > 59) {
        min += _min - 60;
        // input_1값 + sec / 60 값 > 23 보다 크면
    } else {
        sec += 60;
        min += _min;
    }
} else {
    // _sec = 기존에 있는 값 + 입력한 값 % 60 나머지 값
    // _min = 기존에 있는 값 + 입력한 값 / 60 값

    if(_min > 59) {


        min += _min - 60;
        // input_1값 + sec / 60 값 > 23 보다 크면
    } else {
        min += _min;
        console.log(input_1 + _hour > 23)
        if(input_1 + _hour > 23) {
            // 시는 입력값 + (분 입력값 + )
            hour += input_1 + _hour - 24;
        } else {
            hour += input_1;
        }
    }
    sec += input_4_2;
}

*/

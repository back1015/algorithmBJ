var fs = require("fs");
var input = fs.readFileSync("input.in").toString().replace(/\r/g, "").split("\n");
let basic_length = parseInt(input[0]);
let mentality_length = input[basic_length + 1];

number = [];
for (let x = 1; x <= basic_length; x++) {
    number.push(input[x]);
}

if (mentality_length === "1") {
    for (let i = 0; i < basic_length; i++) {
        console.log(number[i]);
    }
} else if (mentality_length === "2") {
    for (let i = 0; i < basic_length; i++) {
        const result = Array.from(number[i]);
        const reverseArry = result.reverse();
        console.log(reverseArry.join(""));
    }
} else if (mentality_length === "3") {
    const result = number.reverse();
    for (let i = 0; i < basic_length; i++) {
        console.log(result[i]);
    }
}

/*
    1. 심리 상태 1 일때 변경 없이 배열 노출
    if( 심리 상태 1일 경우 ) {
        for(i 는 basic_length만큼 순회) {
            현재 배열 그대로 호출
        }
    }
    2. 심리 상태 2 일때 배열의 열 역순
    else if( 심리 상태 2일 경우 ) {
        for(i 는 basic_length만큼 순회) {
            const result = 열을 배열로 만든다.
            const reverseArry = result 만든 배열은 reverse한다.

            reverse한 배열을 join으로 호출
        }
    }
    3. 심리 상태 3 일때 배열의 행 역순
    else if( 심리 상태 3일 경우 ) {
        const result = input 배열 자체를 reverse 한다.
        for (i 는 basic_length만큼 순회) {
            순회하면서 역순된 result 값을 호출
        }
    }
*/

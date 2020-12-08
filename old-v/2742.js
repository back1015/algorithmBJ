var fs = require("fs");
var input = fs.readFileSync("input.in").toString().split(" ");
var a = parseInt(input[0]);

let result = "";

for (let i = a; i > 0; i--) {
    result += `${i}\n`;
}

console.log(result);

/*
    console 로그는 한번만 찍을수 있게만 해야된다. 결론은 변수 만들고 한번에 넣은 뒤에  콘솔로
    한번만 호출할수 방식으로 해야될듯~
*/

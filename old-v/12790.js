var fs = require("fs");
var input = fs.readFileSync("input.in").toString().split("\n");
let basic_length = input[0];

/*
    filterData 함수로 배열로 만든다.
    input으로 받은 값들을 split(" ") 후 Number값으로 변환 후 return
*/
function filterData(data) {
    const filterArr = data.map((v) => v.split(" ").map((x) => parseInt(x)));
    filterArr.shift();
    return filterArr;
}

const newArray = filterData(input);

/*
    for(basic_length 만큼 순회(3)) {
        hp = newArray[i][0] + newArray[i][4]
        mp = newArray[i][1] + newArray[i][5]
        at = newArray[i][2] + newArray[i][6]
        de = newArray[i][3] + newArray[i][7]

        curr[0] = hp 가 만약 1 보다 작으면 1 반환
        curr[1] = mp 가 만약 1 보다 작으면 1 반환
        curr[2] = at 가 만약 0 보다 작으면 0 반환
        curr[3] = de 반환

        function resultSum(value) {
            const total = 1 * value[0](HP) + 5 * value[1](MP) + 2 * value[2](공격력) + 2 * value[3](방어력)
            console.log(total);
        }
    }
*/

for (let i = 0; i < basic_length; i++) {
    let curr = [];

    const hp = newArray[i][0] + newArray[i][4];
    const mp = newArray[i][1] + newArray[i][5];
    const at = newArray[i][2] + newArray[i][6];
    const de = newArray[i][3] + newArray[i][7];

    curr[0] = hp < 1 ? 1 : hp;
    curr[1] = mp < 1 ? 1 : mp;
    curr[2] = at < 0 ? 0 : at;
    curr[3] = de;

    resultSum(curr);
}

function resultSum(value) {
    const total = value[0] * 1 + value[1] * 5 + value[2] * 2 + value[3] * 2;
    console.log(total);
}

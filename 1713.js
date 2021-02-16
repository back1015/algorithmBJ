const fs = require("fs");
const line = fs.readFileSync("./dev/stdin").toString().replace(/\r/g, "").trim().split("\n");
const N = +line[0];
const T = +line[1];
const input = line[2].split(" ");

function solution() {
    let pic_frame = new Map();
    for (let item of input) {
        // 2. pic_frame에 key 값과 동일 할 경우 실행
        //   3. recom value값을 증가 시킨다.
        //   4. continue 아래 조건으로 계속 실행
        if (pic_frame.has(item)) {
            let recom = pic_frame.get(item);
            pic_frame.set(item, ++recom);
            continue;
        }

        // 5. pic_frame size 이 3과 같거나 크거나
        if (pic_frame.size >= N) {
            let min = T + 1;
            let delKey = "";
            // 6. pic_frame forEach
            pic_frame.forEach((val, key) => {
                // 7. if(val 값이 T + 1 보다 작으면 실행)
                // 삭제할지 안할지 선택 조건
                if (val < min) {
                    min = val;

                    delKey = key;
                }
            });
            pic_frame.delete(delKey);
        }

        // 1. 초기에는 pic_frame이 없으니 N개 까지 채움.....
        if (pic_frame.size + 1 <= N) {
            pic_frame.set(item, 1);
        }
    }
    return pic_frame;
}

const total = solution();
const output_arr = [];
for (let [key, value] of total) {
    output_arr.push(key);
}

console.log(output_arr.sort((a, b) => a - b).join(" "));

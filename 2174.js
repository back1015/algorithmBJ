const fs = require("fs");
const line = fs.readFileSync("./dev/stdin").toString();

function filterInput() {
    const input = line.trim().split("\n");
    const data = input.map((numbers) => numbers.split(" "));

    // 땅의 크기
    const land = data.shift();
    const A = Number(land[0]);
    const B = Number(land[1]);

    // 로봇들의 정보
    const robot_info = data.shift().map(Number);
    const N = robot_info[0]; // 갯수
    const M = robot_info[1]; // 명령
    // 로봇의 초기 위치 값
    const pos = data.splice(0, N);
    const command = data;

    // 로봇의 갯수와 명령 횟수
    return { A, B, N, M, pos, command };
}

/**
 * @description 의사코드 작성
 * 1. 5 * 4 (판을 만들때 반대로 만들어줘야된다?).
 * 2. 그 판에는 N개의 봇의 위치 있고 M번의 명령을 내릴수 있다.
 * 3. 초기 봇은 1, 1, E 를 바라 보고 있다.
 * 4. 초기 봇은 5, 3, W를 바라 보고 있다.
 * 5. 커맨드 1 F 7 / 2 F 7  [몇번째 로봇, 어디로 방향으로, 몇번을 움직인다]
 *  ==> 방향은 L R F 으로 갈수 있다.
 *  if(로봇 방향 E) 1, 1 + 7, E
 *  if(로봇 방향 W)
 *
 * [조건]
 * 1. 움직이는 로봇이 만약 5 * 4에 벗어났을때
 *  Robot ${몇번째 로봇} crashes into the wall
 * 2. 움직이는 로봇이 만약 다른 로봇을 부딪혔을때
 *  Robot ${움직이는 로봇} crashes into robot ${부딪힌 로봇}
 *

 */

function solution() {
    const { A, B, N, M, pos, command } = filterInput();
    // 현재 땅 제작
    const land_board = Array.from(Array(B), () => Array(A).fill(0));

    // 초기 로봇 위치 설정하기
    for (let i = 0; i < N; i++) {
        const x = Math.abs(Number(pos[i][1]) - B);
        const y = Number(pos[i][0]) - 1;
        const init_pos = pos[i][2].replace(/\r/g, "");

        let dir;
        if (init_pos === "N") {
            dir = 0;
        } else if (init_pos === "E") {
            dir = 1;
        } else if (init_pos === "S") {
            dir = 2;
        } else {
            dir = 3;
        }
        land_board[x][y] = { robot: i + 1, dir, x, y };
    }

    // 명령어 for문
    for (let j = 0; j < M; j++) {
        const order = command[j][1];
        const arr = land_board.flat();
        const robot_type = arr.filter((v) => v.robot === Number(command[j][0]));

        let { robot, dir, x, y } = robot_type[0];
        let cur_dir = dir;
        let comCount = Number(command[j][2]);
        if (order === "F") {
            let cur_x = x;
            let cur_y = y;
            while (comCount--) {
                if (dir === 0) {
                    cur_x = cur_x - 1;
                } else if (dir === 2) {
                    cur_x = cur_x + 1;
                } else if (dir === 1) {
                    cur_y = cur_y + 1;
                } else if (dir === 3) {
                    cur_y = cur_y - 1;
                }

                if (cur_x < 0 || cur_x >= B || cur_y < 0 || cur_y >= A) {
                    console.log(`Robot ${robot} crashes into the wall`);
                    return false;
                }
                if (cur_x < B && cur_y < A) {
                    if (land_board[cur_x][cur_y]) {
                        console.log(
                            `Robot ${robot} crashes into robot ${land_board[cur_x][cur_y].robot}`
                        );
                        return false;
                    }
                }
            }
            let temp = land_board[x][y];
            land_board[x][y].x = cur_x;
            land_board[x][y].y = cur_y;
            land_board[cur_x][cur_y] = temp;
            land_board[x][y] = 0;
        } else if (order === "R") {
            // 명령어에서 로봇 [0] 찾아서 dir만 변경
            while (comCount--) {
                // console.log("R> 기존", cur_dir);
                cur_dir = (cur_dir + 1) % 4;
                // console.log("R>>> 실행", cur_dir);
            }
            land_board[x][y].dir = cur_dir;
        } else if (order === "L") {
            // 명령어에서 로봇 [0] 찾아서 dir만 변경
            while (comCount--) {
                // console.log("L> 기존", cur_dir);
                cur_dir = (cur_dir - 1 + 4) % 4;
                // console.log("L>>> 실행", cur_dir);
            }
            land_board[x][y].dir = cur_dir;
        }
    }
    console.log(land_board);
    console.log("OK");
}

solution();

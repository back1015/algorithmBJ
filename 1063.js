const fs = require("fs");
const command = fs.readFileSync("./dev/stdin").toString().replace(/\r/g, "").split("\n");
const input = command.shift().toString().split(" ");
const N = parseInt(input.pop());
//            [R, L, B, T, RT, LT, RB, LB]
const moveW = [1, -1, 0, 0, 1, -1, 1, -1];
const moveH = [0, 0, -1, 1, 1, 1, -1, -1];

const chess_board = [];

// 체스판 초기 위치 값 세팅
for (let i = 0; i < input.length; i++) {
    const mal = ["king", "stone"];
    const pos = input[i].toString().trim().split("");
    const char = pos[0].charCodeAt(0);

    chess_board[mal[i]] = {
        w: char,
        h: +pos[1],
    };
}

for (let i = 0; i < N; i++) {
    const move_cur = direction(command[i]);
    let kingW = chess_board["king"].w + moveW[move_cur];
    let kingH = chess_board["king"].h + moveH[move_cur];
    /*
    console.log(`${chess_board["king"].w} + ${moveW[move_cur]}`, kingW);
    console.log(kingH); */

    if (kingW < 65 || kingW > 72 || kingH < 1 || kingH > 8) {
        continue;
    }
    if (kingW === chess_board["stone"].w && kingH === chess_board["stone"].h) {
        let stoneW = chess_board["stone"].w + moveW[move_cur];
        let stoneH = chess_board["stone"].h + moveH[move_cur];
        if (stoneW < 65 || stoneW > 72 || stoneH < 1 || stoneH > 8) {
            continue;
        }
        chess_board["stone"].w = stoneW;
        chess_board["stone"].h = stoneH;
    }

    console.log(chess_board);
    console.log("++++++++++");
    chess_board["king"].w = kingW;
    chess_board["king"].h = kingH;
}

// 커맨드 명령어에 따른 위치 값
function direction(dir) {
    if (dir === "R") {
        return 0;
    } else if (dir === "L") {
        return 1;
    } else if (dir === "B") {
        return 2;
    } else if (dir === "T") {
        return 3;
    } else if (dir === "RT") {
        return 4;
    } else if (dir === "LT") {
        return 5;
    } else if (dir === "RB") {
        return 6;
    } else if (dir === "LB") {
        return 7;
    } else {
        return -1;
    }
}

function outPutPrint() {
    const kingPrint = `${String.fromCharCode(chess_board["king"].w)}${chess_board["king"].h}`;
    const stonePrint = `${String.fromCharCode(chess_board["stone"].w)}${chess_board["stone"].h}`;

    console.log(kingPrint);
    console.log(stonePrint);
}
outPutPrint();

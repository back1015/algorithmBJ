const { dir } = require("console");
const fs = require("fs");
let input = fs.readFileSync("./dev/stdin").toString().split("\n");

const [a, b] = input[0]
    .trim()
    .split(" ")
    .map((elem) => parseInt(elem));
const [n, m] = input[1]
    .trim()
    .split(" ")
    .map((elem) => parseInt(elem));
const robotMap = {};

function rotateRobot(current, move) {
    const rotation = ["N", "E", "S", "W"];
    let idx = rotation.indexOf(current);
    if (move === "R") {
        idx = idx + 1;
    } else if (move === "L") {
        idx = idx - 1;
    }
    idx = idx % 4;
    idx = idx < 0 ? 3 : idx;
    return rotation[idx];
}

function moveRobot(currentRobot) {
    let { w, h, direction } = currentRobot;
    if (currentRobot.direction === "N") {
        h = h + 1;
    } else if (currentRobot.direction === "S") {
        h = h - 1;
    } else if (currentRobot.direction === "E") {
        w = w + 1;
    } else if (currentRobot.direction === "W") {
        w = w - 1;
    }
    return { w, h, direction };
}

function isCrushedOnWall(currentRobot, robot) {
    const { w, h } = currentRobot;
    if (w === 0 || h === 0 || w > a || h > b) {
        console.log(`Robot ${robot} crashes into the wall`);
        return true;
    }
    return false;
}

function isCrushedOnRobot(currentRobot, robotMap, robot) {
    let isCollide = false;
    Object.entries(robotMap).forEach(([key, { w, h }]) => {
        if (w === currentRobot.w && h === currentRobot.h && key !== robot) {
            console.log(`Robot ${robot} crashes into robot ${key}`);
            isCollide = true;
        }
    });

    return isCollide;
}

// 로봇들의 초기 위치 값
for (let i = 0; i < n; i++) {
    const [w, h, direction] = input[i + 2].trim().split(" ");
    robotMap[i + 1] = {
        w: parseInt(w),
        h: parseInt(h),
        direction,
    };
}

for (let i = 0; i < m; i++) {
    const [ro, command, re] = input[i + 2 + n].trim().split(" ");
    const robot = parseInt(ro);
    const repeat = parseInt(re);

    for (let j = 0; j < repeat; j++) {
        let currentRobot = robotMap[robot];
        if (command === "L") {
            currentRobot.direction = rotateRobot(currentRobot.direction, "L");
        } else if (command === "R") {
            currentRobot.direction = rotateRobot(currentRobot.direction, "R");
        } else if (command === "F") {
            currentRobot = moveRobot(currentRobot);
            if (isCrushedOnWall(currentRobot, robot)) {
                return;
            }

            if (isCrushedOnRobot(currentRobot, robotMap, robot)) {
                return;
            }
        }
        robotMap[robot] = currentRobot;
    }
}
console.log(robotMap);
console.log("OK");

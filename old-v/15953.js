var fs = require("fs");
let input = fs.readFileSync("input.in").toString().split("\n");

let lowLength = Number(input[0]);
let numbers = [];

for (let x = 1; x <= lowLength; x++) {
    numbers.push(input[x].split(" "));
}

/*
for (초기 i 는 0 이고 lowLength 만큼 증가) {
    const a = Number(numbers[i][0]);
    const b = Number(numbers[i][1]);

    let total_a = 0;
    let total_b = 0;

    if (a값이 1과 동일할때) {
        total_a = 500;
    } else if (a값이 2와 동일하고 3과 동일할때) {
        total_a = 300;
    } else if (a값이 4보다 크면 6보다 적고 동일할때) {
        total_a = 200;
    } else if (a값이 7보다 크면 10보다 적고 동일할때) {
        total_a = 50;
    } else if (a값이 11보다 크면 15보다 적고 동일할때) {
        total_a = 30;
    } else if (a값이 16보다 크면 21보다 적고 동일할때) {
        total_a = 10;
    } else {
        total_a = 0;
    }

    if (b값이 1과 동일할때) {
        total_b = 512;
    } else if (b값이 2와 동일하고 3과 동일할때) {
        total_b = 256;
    } else if (b값이 4보다 크면 7보다 적고 동일할때) {
        total_b = 128;
    } else if (b값이 8보다 크면 15보다 적고 동일할때) {
        total_b = 64;
    } else if (b값이 16보다 크면 31보다 적고 동일할때) {
        total_b = 32;
    } else {
        total_b = 0;
    }

    // 첫번째 조건에 맞는 값 + 두번째 조건에 맞는 값 * 10000;
    console.log((total_a + total_b) * 10000);
}
*/

for (let i = 0; i < lowLength; i++) {
    const a = Number(numbers[i][0]);
    const b = Number(numbers[i][1]);

    let total_a = 0;
    let total_b = 0;

    if (a === 1) {
        total_a = 500;
    } else if (a >= 2 && a <= 3) {
        total_a = 300;
    } else if (a >= 4 && a <= 6) {
        total_a = 200;
    } else if (a >= 7 && a <= 10) {
        total_a = 50;
    } else if (a >= 11 && a <= 15) {
        total_a = 30;
    } else if (a >= 16 && a <= 21) {
        total_a = 10;
    } else {
        total_a = 0;
    }

    if (b === 1) {
        total_b = 512;
    } else if (b >= 2 && b <= 3) {
        total_b = 256;
    } else if (b >= 4 && b <= 7) {
        total_b = 128;
    } else if (b >= 8 && b <= 15) {
        total_b = 64;
    } else if (b >= 16 && b <= 31) {
        total_b = 32;
    } else {
        total_b = 0;
    }

    console.log((total_a + total_b) * 10000);
}

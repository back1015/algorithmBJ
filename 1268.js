const fs = require("fs");
const line = fs.readFileSync("./dev/stdin").toString();
const input = line.trim().split("\n");
const data = input.map((numbers) => numbers.split(" ").map(Number));
const N = data.shift();
const students = [];

for (let i = 0; i < N; i++) {
    let student = i + 1;
    let count = 0;
    let grade = data[i];
    let check = false;
    students[i] = { count, student, grade, check };
}

for (let i = 0; i < N; i++) {
    for (let j = 0; j < 5; j++) {
        for (let k = 0; k < N; k++) {
            if (students[i].grade[j] === students[k].grade[j] && i !== k) {
                if (students[k].check === true) {
                    continue;
                } else {
                    students[i].count++;
                    students[k].check = true;
                    break; // <<<<<<<<<
                }
            }
        }
    }
    console.log(students);
    for (let r = 0; r < N; r++) {
        students[r].check = false;
    }
}

function outPut() {
    let max = 0;
    let max_student = 0;
    for (let student of students) {
        if (student.count > max) {
            max = student.count;
            max_student = student.student;
        } else if (student.count === max) {
            if (max_student > student.student) {
                max_student = student.student;
            }
            if (max_student === 0) {
                max_student = 1;
            }
        }
    }
    console.log(max_student);
}

outPut();

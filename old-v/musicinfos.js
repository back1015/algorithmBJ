const m = "ABCDEFG";
const musicinfos = ["12:00,12:14,HELLO,CDEFGAB", "13:00,13:05,WORLD,ABCDEF"];
// HELLo
// https://programmers.co.kr/learn/courses/30/lessons/17683
// CC#BCC#BCC#BCC#B	[03:00,03:30,FOO,CC#B, 04:00,04:08,BAR,CC#BCC#BCC#B]
function solution(m, musicinfos) {
    var answer = "";

    const m_ar = [];
    const music_ar = [];
    const string = musicinfos.join(",");

    m_ar.push(m.split(""));
    music_ar.push(string.split(","));

    console.log(m_ar, music_ar);

    return answer;
}

solution(m, musicinfos);

/*
Topic Covered: Control Flow
Concepts Practiced: if else, else if, switch, for loop, while loop
Practice problem included at bottom.
*/

let marks = 75;

// if else if
if (marks >= 90) {
    console.log("grade A");
} else if (marks >= 60) {
    console.log("grade B");
} else {
    console.log("fail");
}

// switch
let day = 2;
switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    default:
        console.log("other day");
}

// for loop
for (let i = 1; i <= 5; i++) {
    console.log("count " + i);
}

// while loop
let n = 3;
while (n > 0) {
    console.log("n is " + n);
    n--;
}

// ---- Practice problem ----
// print all even numbers from 1 to 10
for (let i = 1; i <= 10; i++) {
    if (i % 2 == 0) {
        console.log("even: " + i);
    }
}

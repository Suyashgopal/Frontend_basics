/*
Topic Covered: Debugging
Concepts Practiced: console methods, debugger keyword, common beginner bugs and how to find them
*/

// different console methods help debugging
console.log("normal message");
console.warn("this is a warning");
console.error("this is an error");
console.table([{ name: "amit", age: 21 }, { name: "riya", age: 20 }]);

// console.log variables to check their value
let a = 5;
let b = "5";
console.log(a, typeof a); // 5 number
console.log(b, typeof b); // 5 string  <- bug source! comparing them with == is tricky

// debugger keyword pauses code if devtools open
function buggy() {
    let x = 10;
    // debugger;  // uncomment + open devtools to pause here
    let y = x * 2;
    return y;
}
console.log(buggy());

// common beginner bug: using = instead of ==
let n = 5;
if (n == 5) {   // correct (= would just assign, not compare)
    console.log("n is 5");
}

// tip: read the error line number in console to find the bug

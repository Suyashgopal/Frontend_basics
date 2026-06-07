/*
Topic Covered: Functions
Concepts Practiced: function declaration, parameters, return, arrow function, default param
*/

// normal function
function add(a, b) {
    return a + b;
}
console.log(add(2, 3)); // 5

// function with default value
function greet(name = "guest") {
    return "hi " + name;
}
console.log(greet());        // hi guest
console.log(greet("amit"));  // hi amit

// function expression (stored in variable)
const square = function (n) {
    return n * n;
};
console.log(square(4)); // 16

// arrow function (short way)
const cube = (n) => n * n * n;
console.log(cube(2)); // 8

// ---- Practice ----
// function to check even or odd
function checkEvenOdd(num) {
    if (num % 2 == 0) return "even";
    else return "odd";
}
console.log(checkEvenOdd(7)); // odd

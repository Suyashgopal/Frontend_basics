/*
Topic Covered: Operators
Concepts Practiced: arithmetic, comparison, logical, == vs ===, assignment operators
*/

let a = 10;
let b = 3;

// arithmetic
console.log(a + b);  // 13
console.log(a - b);  // 7
console.log(a * b);  // 30
console.log(a % b);  // 1 (remainder)

// comparison
console.log(a > b);   // true
console.log(a == 10); // true

// == checks only value, === checks value AND type
console.log(5 == "5");   // true  (beginners get confused here)
console.log(5 === "5");  // false (different type)

// logical
let x = true, y = false;
console.log(x && y); // false (and)
console.log(x || y); // true  (or)
console.log(!x);     // false (not)

// assignment shortcuts
let c = 5;
c += 2; // same as c = c + 2
console.log(c); // 7

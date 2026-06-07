/*
Topic Covered: ES6+ Features
Concepts Practiced: let/const, template literals, destructuring, spread, rest, default params, arrow fn
*/

// template literals - use backticks and ${ }
let name = "amit";
let age = 21;
console.log(`my name is ${name} and i am ${age}`);

// destructuring array
let arr = [1, 2, 3];
let [a, b] = arr;
console.log(a, b); // 1 2

// destructuring object
let user = { uname: "riya", city: "delhi" };
let { uname, city } = user;
console.log(uname, city); // riya delhi

// spread operator - copy / merge
let n1 = [1, 2];
let n2 = [3, 4];
let merged = [...n1, ...n2];
console.log(merged); // [1,2,3,4]

// rest operator - collect many args into array
function addAll(...nums) {
    return nums.reduce((x, y) => x + y, 0);
}
console.log(addAll(1, 2, 3, 4)); // 10

// object shorthand
let x = 5, y = 10;
let point = { x, y };
console.log(point);

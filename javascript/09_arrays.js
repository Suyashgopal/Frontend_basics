/*
Topic Covered: Arrays
Concepts Practiced: create array, access by index, push, pop, shift, unshift, length, loop
*/

// array holds many values
let fruits = ["apple", "mango", "banana"];

// access by index (starts from 0)
console.log(fruits[0]); // apple
console.log(fruits.length); // 3

// add to end
fruits.push("orange");
// remove from end
fruits.pop();

// add to start
fruits.unshift("grapes");
// remove from start
fruits.shift();

console.log(fruits);

// loop through array
for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}

// for of loop (easier)
for (let f of fruits) {
    console.log("fruit: " + f);
}

// ---- Practice ----
// find biggest number in array
let nums = [4, 9, 2, 7, 1];
let max = nums[0];
for (let i = 1; i < nums.length; i++) {
    if (nums[i] > max) max = nums[i];
}
console.log("max is " + max);

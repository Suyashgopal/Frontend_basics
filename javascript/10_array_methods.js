/*
Topic Covered: Array Methods
Concepts Practiced: map, filter, reduce, find, includes, sort, indexOf
HackerRank style practice problems at bottom.
*/

let nums = [1, 2, 3, 4, 5, 6];

// map - make new array by changing each item
let doubled = nums.map(n => n * 2);
console.log(doubled); // [2,4,6,8,10,12]

// filter - keep only items that pass condition
let even = nums.filter(n => n % 2 == 0);
console.log(even); // [2,4,6]

// reduce - combine all into one value (here sum)
let total = nums.reduce((acc, n) => acc + n, 0);
console.log(total); // 21

// find - first item that matches
let firstBig = nums.find(n => n > 3);
console.log(firstBig); // 4

// includes - check if value present
console.log(nums.includes(3)); // true

// sort (note: sort converts to string by default, use compare fn for numbers)
let arr = [10, 2, 33, 4];
arr.sort((a, b) => a - b);
console.log(arr); // [2,4,10,33]

// ---- Practice problem 1 ----
// given array of names, return only names longer than 4 letters
let names = ["amit", "rohit", "ria", "sneha"];
let longNames = names.filter(n => n.length > 4);
console.log(longNames); // ['rohit','sneha']

// ---- Practice problem 2 (HackerRank style) ----
// find sum of all positive numbers in array
let mix = [3, -2, 5, -8, 7];
let posSum = mix.filter(n => n > 0).reduce((a, b) => a + b, 0);
console.log("positive sum: " + posSum); // 15

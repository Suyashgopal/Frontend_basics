/*
Topic Covered: Higher Order Functions
Concepts Practiced: function that takes function as argument, function returning function, callback
*/

// HOF = a function that takes another function OR returns a function

// 1) takes a function as argument
function calculate(a, b, op) {
    return op(a, b); // op is a function passed in
}
let sum = calculate(5, 3, function (x, y) { return x + y; });
console.log(sum); // 8

// 2) returns a function
function multiplier(factor) {
    return function (n) {
        return n * factor;
    };
}
let double = multiplier(2);
let triple = multiplier(3);
console.log(double(5)); // 10
console.log(triple(5)); // 15

// 3) built in HOF example - forEach takes a callback
let nums = [1, 2, 3];
nums.forEach(function (item) {
    console.log("item is " + item);
});

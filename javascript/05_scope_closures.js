/*
Topic Covered: Scope & Closures
Concepts Practiced: global vs local scope, block scope (let), closure (function remembers variable)
*/

// global scope - available everywhere
let g = "i am global";

function test() {
    // local scope - only inside this function
    let local = "i am local";
    console.log(g);     // works
    console.log(local); // works
}
test();
// console.log(local); // ERROR - local not available outside

// block scope with let
{
    let blockVar = 10;
    console.log(blockVar); // works inside block
}
// console.log(blockVar); // ERROR

// ---- Closure ----
// inner function remembers the outer variable even after outer is done
function counter() {
    let count = 0;          // private variable
    return function () {
        count++;            // inner still remembers count
        return count;
    };
}

let c = counter();
console.log(c()); // 1
console.log(c()); // 2
console.log(c()); // 3  (count stays alive because of closure)

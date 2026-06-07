/*
Topic Covered: JS Introduction + Syntax + Data Types
Concepts Practiced: var/let/const, console.log, primitive data types, typeof
Run with: node 01_intro_syntax_datatypes.js  (or paste in browser console)
*/

// this is how we print in js
console.log("hello js");

// 3 ways to make variable
var a = 10;       // old way
let b = "amit";   // new way, can change
const pi = 3.14;  // cannot change

// different data types
let num = 5;            // number
let name = "riya";      // string
let isOn = true;        // boolean
let nothing = null;     // null
let notSet;             // undefined

// typeof tells the data type
console.log(typeof num);     // number
console.log(typeof name);    // string
console.log(typeof isOn);    // boolean
console.log(typeof notSet);  // undefined

// string can join with +
let full = name + " is learning js";
console.log(full);

/*
Topic Covered: Callbacks & Callback Hell
Concepts Practiced: callback function, setTimeout, nested callbacks problem (callback hell)
*/

// a callback is a function passed to run later

// simple callback example
function getData(callback) {
    // setTimeout fakes a delay (like waiting for server)
    setTimeout(function () {
        callback("data ready");
    }, 1000);
}

getData(function (result) {
    console.log(result); // runs after 1 sec
});

// ---- Callback Hell ----
// when callbacks are nested inside callbacks it becomes messy
// this pyramid shape is called "callback hell"
function step1(cb) {
    setTimeout(() => { console.log("step 1 done"); cb(); }, 500);
}
function step2(cb) {
    setTimeout(() => { console.log("step 2 done"); cb(); }, 500);
}
function step3(cb) {
    setTimeout(() => { console.log("step 3 done"); cb(); }, 500);
}

// hard to read when many nested
step1(function () {
    step2(function () {
        step3(function () {
            console.log("all steps done");
        });
    });
});

// promises (next file) solve this mess

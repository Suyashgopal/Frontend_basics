/*
Topic Covered: Promises
Concepts Practiced: new Promise, resolve, reject, then, catch, chaining
*/

// a promise is a value that will come later (success or fail)
let p = new Promise(function (resolve, reject) {
    let success = true;
    if (success) {
        resolve("got the data"); // success
    } else {
        reject("something failed"); // error
    }
});

// then runs on success, catch runs on error
p.then(function (res) {
    console.log("success: " + res);
}).catch(function (err) {
    console.log("error: " + err);
});

// ---- chaining promises (fixes callback hell) ----
function wait(msg) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(msg);
            resolve();
        }, 500);
    });
}

// much cleaner than nested callbacks
wait("step 1")
    .then(() => wait("step 2"))
    .then(() => wait("step 3"))
    .then(() => console.log("all done with promises"));

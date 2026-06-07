/*
Topic Covered: Async JavaScript
Concepts Practiced: async function, await, try catch with async, why async is used
*/

// async/await is the newest and cleanest way to handle promises

function getUser() {
    return new Promise((resolve) => {
        setTimeout(() => resolve("user amit"), 1000);
    });
}

// async function lets us use await inside
async function show() {
    console.log("loading...");
    // await pauses here until promise is done
    let user = await getUser();
    console.log("got: " + user);
}
show();

// async with error handling using try catch
function risky() {
    return new Promise((resolve, reject) => {
        setTimeout(() => reject("server error"), 800);
    });
}

async function run() {
    try {
        let data = await risky();
        console.log(data);
    } catch (err) {
        // catch handles the rejected promise
        console.log("caught: " + err);
    }
}
run();

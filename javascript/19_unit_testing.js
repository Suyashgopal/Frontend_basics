/*
Topic Covered: Unit Testing
Concepts Practiced: what is a unit test, writing a tiny test function, testing pure functions
Note: real projects use Jest/Mocha. Here i made a simple test helper to understand the idea.
Run with: node 19_unit_testing.js
*/

// the function we want to test
function add(a, b) {
    return a + b;
}
function isEven(n) {
    return n % 2 === 0;
}

// tiny test helper (just to learn the concept)
function expect(actual) {
    return {
        toBe: function (expected) {
            if (actual === expected) {
                console.log("PASS");
            } else {
                console.log("FAIL: expected " + expected + " but got " + actual);
            }
        }
    };
}

// writing some unit tests
expect(add(2, 3)).toBe(5);     // PASS
expect(add(-1, 1)).toBe(0);    // PASS
expect(isEven(4)).toBe(true);  // PASS
expect(isEven(7)).toBe(false); // PASS

// example of a failing test (wrong expected on purpose)
expect(add(2, 2)).toBe(5);     // FAIL

/*
In real life with Jest it looks like:
   test('adds numbers', () => {
       expect(add(2,3)).toBe(5);
   });
*/

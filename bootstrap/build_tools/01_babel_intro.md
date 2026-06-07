<!--
Topic Covered: Babel Introduction
Concepts Practiced: what babel is, why we need it, what it does to modern js
-->

# Babel Introduction

## What is Babel?
Babel is a tool that converts modern JavaScript (ES6+) into older JavaScript
so it can run in old browsers that dont understand new syntax.

## Why needed?
- new features like arrow functions, let/const, classes, async/await
- old browsers (like old IE) dont support them
- babel "transpiles" new code -> old code

## Example
Modern code i write:
```js
const add = (a, b) => a + b;
```

Babel converts it to:
```js
"use strict";
var add = function add(a, b) {
  return a + b;
};
```

## Install
```
npm install --save-dev @babel/core @babel/cli @babel/preset-env
```

## Run babel on a file
```
npx babel app.js --out-file app-compiled.js
```

So basically: babel = translator from new js to old js.

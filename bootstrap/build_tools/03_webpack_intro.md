<!--
Topic Covered: Webpack Introduction
Concepts Practiced: what webpack is, bundling, entry/output, why bundle
-->

# Webpack Introduction

## What is Webpack?
Webpack is a "module bundler". It takes many js files (and css, images)
and bundles them into one (or few) files for the browser.

## Why bundle?
- browser loading 50 separate js files = slow
- webpack combines them into one bundle.js = faster
- also can minify (make smaller)

## Basic idea
```
entry (app.js)  ->  webpack  ->  output (bundle.js)
```

## webpack.config.js (basic)
```js
const path = require("path");

module.exports = {
  // starting file
  entry: "./src/index.js",
  // where to put the result
  output: {
    filename: "bundle.js",
    path: path.resolve(__dirname, "dist")
  },
  mode: "development"
};
```

## Install + run
```
npm install --save-dev webpack webpack-cli
npx webpack
```

Then in html just load the one bundle:
```html
<script src="dist/bundle.js"></script>
```

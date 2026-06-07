<!--
Topic Covered: Babel + Webpack
Concepts Practiced: using babel-loader inside webpack so webpack also transpiles modern js
-->

# Babel + Webpack together

Webpack bundles files. Babel converts modern js to old js.
We connect them using `babel-loader`.

## Install
```
npm install --save-dev webpack webpack-cli babel-loader @babel/core @babel/preset-env
```

## webpack.config.js with babel-loader
```js
const path = require("path");

module.exports = {
  entry: "./src/index.js",
  output: {
    filename: "bundle.js",
    path: path.resolve(__dirname, "dist")
  },
  module: {
    rules: [
      {
        // run babel on all .js files (skip node_modules)
        test: /\.js$/,
        exclude: /node_modules/,
        use: {
          loader: "babel-loader",
          options: {
            presets: ["@babel/preset-env"]
          }
        }
      }
    ]
  },
  mode: "development"
};
```

## How it works
1. webpack reads index.js and its imports
2. for each .js file babel-loader converts modern -> old js
3. webpack bundles everything into bundle.js

So now i get BOTH: bundling + browser compatibility.

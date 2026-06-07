<!--
Topic Covered: Webpack with TypeScript
Concepts Practiced: ts-loader, tsconfig.json, bundling typescript with webpack
-->

# Webpack with TypeScript

TypeScript adds types to js. Webpack can bundle .ts files using `ts-loader`.

## Install
```
npm install --save-dev typescript ts-loader webpack webpack-cli
```

## tsconfig.json
```json
{
  "compilerOptions": {
    "outDir": "./dist",
    "target": "es5",
    "module": "es6"
  }
}
```

## webpack.config.js for typescript
```js
const path = require("path");

module.exports = {
  entry: "./src/index.ts",   // ts entry file
  output: {
    filename: "bundle.js",
    path: path.resolve(__dirname, "dist")
  },
  resolve: {
    extensions: [".ts", ".js"]  // so we can import without extension
  },
  module: {
    rules: [
      {
        // use ts-loader for .ts files
        test: /\.ts$/,
        use: "ts-loader",
        exclude: /node_modules/
      }
    ]
  },
  mode: "development"
};
```

## sample src/index.ts
```ts
// typescript with types
let user: string = "amit";
let age: number = 21;

function greet(name: string): string {
    return "hi " + name;
}
console.log(greet(user));
```

Run `npx webpack` and it compiles ts -> bundled js in dist/bundle.js

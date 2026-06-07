<!--
Topic Covered: Babel Configuration
Concepts Practiced: .babelrc / babel.config.json, presets, targets
-->

# Babel Configuration

Babel needs a config file to know what to convert.

## babel.config.json (or .babelrc)
```json
{
  "presets": [
    ["@babel/preset-env", {
      "targets": "> 0.25%, not dead"
    }]
  ]
}
```

## What is a preset?
A preset is a ready made group of plugins.
- `@babel/preset-env` -> handles all modern js features
- `@babel/preset-react` -> for react JSX
- `@babel/preset-typescript` -> for typescript

## targets
Tells babel which browsers to support.
- `"targets": "defaults"` -> common browsers
- `"targets": { "chrome": "58" }` -> specific version

## package.json scripts
```json
"scripts": {
  "build": "babel src --out-dir dist"
}
```
Then run: `npm run build`

Note: only convert what is needed (targets) so output stays small.

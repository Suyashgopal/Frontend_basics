<!--
Topic Covered: Sass Customization
Concepts Practiced: notes + example on how to customize bootstrap using sass variables
-->

# Bootstrap Sass Customization (notes + example)

Bootstrap is built with Sass. We can change its default colors/sizes by
overriding sass variables BEFORE importing bootstrap.

## Steps
1. Install with npm:
   ```
   npm install bootstrap
   npm install sass --save-dev
   ```

2. Make a file `custom.scss`:

   ```scss
   // 1. change variables FIRST (before import)
   $primary: #ff5722;   // change primary color
   $border-radius: 1rem; // rounder corners
   $font-family-base: 'Poppins', sans-serif;

   // 2. then import bootstrap
   @import "bootstrap/scss/bootstrap";

   // 3. add my own styles after if needed
   .my-box {
       background: $primary;
       padding: 20px;
   }
   ```

3. Compile scss to css:
   ```
   npx sass custom.scss custom.css
   ```

4. Link `custom.css` in html instead of the cdn bootstrap css.

## Why use this?
- change theme colors in one place
- smaller file (can import only needed parts)
- consistent look across whole site

## Note
- order matters! variables must come BEFORE the @import line
- otherwise bootstrap defaults already loaded and your change wont work

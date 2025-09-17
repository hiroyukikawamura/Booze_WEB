var connectSSI = require('connect-ssi');
var browserSync = require("browser-sync");
browserSync({
  server: {
    baseDir: "./dist",
    index: "index.html"
  },
  files: [
    "./dist/**/*.css",
    "./dist/**/*.js",
    "./dist/**/*.html"
  ]
});

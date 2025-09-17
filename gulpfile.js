const gulp = require("gulp");
const plumber = require("gulp-plumber");
const notify = require("gulp-notify");
const imagemin = require("gulp-imagemin");
const imageminMozjpeg = require("imagemin-mozjpeg");
const pngquant = require("imagemin-pngquant");
const del = require("del");
const webp = require('gulp-webp');
const rename = require('gulp-rename');

const path = {
  src: './src/img/**/*',
  dest: './dist/assets/img/',
};
const imageMinify = () => {
  return gulp
    .src(path.src, { since: gulp.lastRun(imageMinify) })
    // .pipe(rename(function(path) {
    //   path.basename += path.extname;
    // }))
    .pipe(plumber({ errorHandler: notify.onError("<%= error.message %>") }))
    .pipe(webp({
      quality: 70,
      method: 6,
    }))
    .pipe(gulp.dest(path.dest));
};
const cleanImage = () => {
  return del(path.dest);
};
const watch = (done) => {
  gulp.watch(path.src, { since: gulp.lastRun(imageMinify) }, imageMinify);
  done();
};
exports.watch = watch;
exports.imagemin = gulp.series(cleanImage, imageMinify);

const gulp = require('gulp');
const sass = require('gulp-sass')(require('sass'));
const cleanCSS = require('gulp-clean-css');
const imagemin = require('gulp-imagemin');
const uglify = require('gulp-uglify');
const obfuscate = require('gulp-obfuscate');

//Compila o sass
function compilaSASS() {
    return gulp.src('./source/scss/main.scss')
        .pipe(sass())
        .pipe(cleanCSS())
        .pipe(gulp.dest('./build/style'))
};

//Compila e minifica imagens
function compilaImages() {
    return gulp.src('./source/images/*', {encoding: false})
        .pipe(imagemin())
        .pipe(gulp.dest('./build/images'))
};

//Compila e obfusca script
function compilaJS() {
    return gulp.src('./source/scripts/**/*.js')
        .pipe(uglify())
        .pipe(obfuscate())
        .pipe(gulp.dest('./build/scripts'))
};

//Executa as funções em serie
exports.default = gulp.series( function () {
    gulp.watch('./source/scripts/*.js', {ignoreInitial: false}, gulp.series(compilaJS));
    gulp.watch('./source/scss/main.scss', {ignoreInitial:false}, gulp.series(compilaSASS));
    gulp.watch('./source/images/**/*', {ignoreInitial: false} , gulp.series(compilaImages));

})

// exports.sass = compilaSASS;
// exports.images = compilaImages;
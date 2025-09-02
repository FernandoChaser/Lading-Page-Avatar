const gulp = require("gulp");
const sass = require("gulp-sass")(require("sass"));
const cleanCSS = require("gulp-clean-css");
const browserSync = require("browser-sync").create();

// Compilar SASS
function styles() {
    return gulp.src("src/sass/style.scss")
        .pipe(sass().on("error", sass.logError))
        .pipe(cleanCSS())
        .pipe(gulp.dest("dist"))
        .pipe(browserSync.stream());
}

// Copiar HTML
function html() {
    return gulp.src("src/*.html")
        .pipe(gulp.dest("dist"))
        .pipe(browserSync.stream());
}

// Servidor
function serve() {
    browserSync.init({
        server: { baseDir: "dist" }
    });
    gulp.watch("src/sass/**/*.scss", styles);
    gulp.watch("src/*.html", html);
}

exports.default = gulp.series(gulp.parallel(styles, html), serve);

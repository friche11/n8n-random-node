const { src, dest, series } = require('gulp');
const fs = require('fs');

function copyNodeIcons() {

  return src('nodes/**/*.{svg,png}', { allowEmpty: true })
    .pipe(dest('dist/nodes'));
}

function copyCredIcons() {
    
  if (!fs.existsSync('credentials')) return Promise.resolve();
  return src('credentials/**/*.{svg,png}', { allowEmpty: true })
    .pipe(dest('dist/credentials'));
}

exports['build:icons'] = series(copyNodeIcons, copyCredIcons);

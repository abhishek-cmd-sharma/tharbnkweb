const Jimp = require('jimp');
const path = require('path');

async function run() {
  const inputPath = path.join(__dirname, 'src', 'img', 'thar-bnk-new-logo.png');
  const outPath = path.join(__dirname, 'src', 'img', 'thar-bnk-cropped.png');

  Jimp.read(inputPath)
    .then(img => {
      if (img.autocrop) {
        img.autocrop(false, false);
      }
      img.write(outPath);
      console.log('Successfully autocropped and saved to ' + outPath);
    })
    .catch(err => {
      console.error('Error cropping image:', err);
    });
}

run();

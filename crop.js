const fs = require('fs');
const path = require('path');

// Try with Jimp
async function run() {
  try {
    const Jimp = require('jimp');
    const inputPath = 'C:\\Users\\lenovo\\.gemini\\antigravity\\brain\\a9e7b09f-e807-44ed-835e-1aa629a4b39d\\media__1774552473900.png';
    const outDir = path.join(__dirname, 'public', 'images');
    const outPath = path.join(outDir, 'irctc-hero.png');

    if (!fs.existsSync(outDir)) {
      fs.mkdirSync(outDir, { recursive: true });
    }

    const img = await Jimp.read(inputPath);
    const width = img.bitmap.width;
    const height = img.bitmap.height;
    
    // Crop top 25% where the logo and text are located
    const cropY = Math.floor(height * 0.25);
    const cropHeight = Math.floor(height * 0.75);
    
    // Perform crop: crop(x, y, w, h)
    await img.crop(0, cropY, width, cropHeight).writeAsync(outPath);
    console.log('Successfully cropped and saved to', outPath);
  } catch (error) {
    console.error('Error cropping image:', error);
  }
}

run();

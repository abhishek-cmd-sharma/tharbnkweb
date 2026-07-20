import { Jimp } from 'jimp';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function run() {
  const inputPath = path.join(__dirname, 'src', 'img', 'thar-bnk-cropped.png');
  const outPath = path.join(__dirname, 'src', 'img', 'thar-bnk-transparent.png');

  try {
    const img = await Jimp.read(inputPath);
    
    img.scan(0, 0, img.bitmap.width, img.bitmap.height, function (x, y, idx) {
      const r = this.bitmap.data[idx + 0];
      const g = this.bitmap.data[idx + 1];
      const b = this.bitmap.data[idx + 2];
      
      // If the pixel is practically white, drop opacity to 0
      if (r > 230 && g > 230 && b > 230) {
         this.bitmap.data[idx + 3] = 0; 
      }
    });

    await img.write(outPath);
    console.log('Successfully made background transparent and saved to ' + outPath);
  } catch(e) { console.error(e); }
}
run();

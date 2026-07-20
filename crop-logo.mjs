import { Jimp } from 'jimp';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function run() {
  const inputPath = path.join(__dirname, 'src', 'img', 'thar-bnk-new-logo.png');
  const outPath = path.join(__dirname, 'src', 'img', 'thar-bnk-cropped.png');

  try {
    const img = await Jimp.read(inputPath);
    img.autocrop({ cropOnlyFrames: false });
    await img.write(outPath);
    console.log('Successfully autocropped and saved to ' + outPath);
  } catch(e) { console.error(e); }
}
run();

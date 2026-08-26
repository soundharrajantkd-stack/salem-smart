const fs = require('fs');
const path = require('path');
const { PNG } = require('pngjs');

const inputPath = 'C:\\Users\\ELCOT\\.gemini\\antigravity-ide\\brain\\9a19c345-8b00-4f4d-9f74-7f76ac5132ce\\.tempmediaStorage\\media_9a19c345-8b00-4f4d-9f74-7f76ac5132ce_1787729380188.png';
const outputPath = path.join(__dirname, 'public', 'images', 'logo.png');

console.log('Processing exact original user image:', inputPath);

const data = fs.readFileSync(inputPath);
const png = PNG.sync.read(data);

const width = png.width;
const height = png.height;
console.log(`Original image dimensions: ${width}x${height}`);

// The circular emblem is centered around (width / 2, 245)
const centerX = width / 2;
const centerY = 245;
const radius = 238;

for (let y = 0; y < height; y++) {
  for (let x = 0; x < width; x++) {
    const idx = (width * y + x) << 2;
    const dx = x - centerX;
    const dy = y - centerY;
    const dist = Math.sqrt(dx * dx + dy * dy);

    // Make pixels outside the circle emblem 100% transparent PNG
    if (dist > radius || y > 486) {
      png.data[idx + 3] = 0;
    } else if (dist > radius - 4) {
      const alphaFactor = Math.max(0, Math.min(1, (radius - dist) / 4));
      png.data[idx + 3] = Math.round(png.data[idx + 3] * alphaFactor);
    }
  }
}

const buffer = PNG.sync.write(png);
fs.writeFileSync(outputPath, buffer);
console.log('Successfully saved clean transparent official logo to:', outputPath);

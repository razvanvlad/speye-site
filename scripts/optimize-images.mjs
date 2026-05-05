import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PUBLIC_DIR = path.join(__dirname, '../public');
const EXTENSIONS = ['.png', '.jpg', '.jpeg'];

async function optimizeImages(dir) {
  const files = fs.readdirSync(dir);

  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      await optimizeImages(fullPath);
    } else {
      const ext = path.extname(file).toLowerCase();
      if (EXTENSIONS.includes(ext)) {
        const webpPath = fullPath.replace(new RegExp(`\\${ext}$`, 'i'), '.webp');
        
        try {
          console.log(`Optimizing: ${file} -> ${path.basename(webpPath)}`);
          await sharp(fullPath)
            .webp({ quality: 85 })
            .toFile(webpPath);
          
          // Optionally remove original
          // fs.unlinkSync(fullPath);
          // console.log(`Removed original: ${file}`);
        } catch (err) {
          console.error(`Error optimizing ${file}:`, err.message);
        }
      }
    }
  }
}

console.log('--- Starting Image Optimization ---');
optimizeImages(PUBLIC_DIR)
  .then(() => console.log('--- Optimization Complete ---'))
  .catch(err => console.error('Fatal error:', err));

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const modelsDir = path.join(__dirname, 'public', 'models');

const requiredFiles = [
  {
    name: 'tiny_face_detector_model-weights_manifest.json',
    minSize: 500, // bytes
    maxSize: 5000
  },
  {
    name: 'tiny_face_detector_model-shard1',
    minSize: 180 * 1024, // ~180 KB
    maxSize: 200 * 1024  // ~200 KB
  },
  {
    name: 'face_expression_model-weights_manifest.json',
    minSize: 500,
    maxSize: 5000
  },
  {
    name: 'face_expression_model-shard1',
    minSize: 1000 * 1024, // ~1 MB
    maxSize: 1500 * 1024  // ~1.5 MB
  }
];

console.log('Verifying model files...\n');
console.log(`Checking directory: ${modelsDir}\n`);

if (!fs.existsSync(modelsDir)) {
  console.error('❌ Models directory does not exist!');
  console.log('Create it with: mkdir public\\models');
  process.exit(1);
}

const files = fs.readdirSync(modelsDir);
let allGood = true;

requiredFiles.forEach(file => {
  const filePath = path.join(modelsDir, file.name);
  const exists = fs.existsSync(filePath);
  
  if (!exists) {
    console.log(`❌ ${file.name} - MISSING`);
    allGood = false;
  } else {
    const stats = fs.statSync(filePath);
    const sizeKB = (stats.size / 1024).toFixed(1);
    const sizeMB = (stats.size / (1024 * 1024)).toFixed(2);
    
    if (stats.size < file.minSize || stats.size > file.maxSize) {
      console.log(`⚠️  ${file.name} - WRONG SIZE (${sizeKB} KB / ${sizeMB} MB)`);
      console.log(`   Expected: ${(file.minSize/1024).toFixed(0)}-${(file.maxSize/1024).toFixed(0)} KB`);
      
      // Check if it's HTML (corrupted)
      try {
        const content = fs.readFileSync(filePath, 'utf8');
        if (content.trim().startsWith('<!doctype') || content.trim().startsWith('<html')) {
          console.log(`   ⚠️  File appears to be HTML (corrupted)!`);
        }
      } catch (e) {}
      
      allGood = false;
    } else {
      console.log(`✓ ${file.name} - OK (${sizeKB} KB)`);
    }
  }
});

console.log('\n' + '='.repeat(60));

if (allGood) {
  console.log('✅ All model files are correct!');
  console.log('You can now run: npm run dev');
} else {
  console.log('❌ Some files are missing or corrupted.');
  console.log('\nPlease follow the instructions in DOWNLOAD_MODELS.md');
  process.exit(1);
}


import https from 'https';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const modelsDir = path.join(__dirname, 'public', 'models');

// Create models directory if it doesn't exist
if (!fs.existsSync(modelsDir)) {
  fs.mkdirSync(modelsDir, { recursive: true });
}

// Model files with their expected sizes
const modelFiles = [
  {
    name: 'tiny_face_detector_model-weights_manifest.json',
    url: 'https://raw.githubusercontent.com/justadudewhohacks/face-api.js-models/master/weights/tiny_face_detector_model-weights_manifest.json',
    expectedSize: '~1 KB'
  },
  {
    name: 'tiny_face_detector_model-shard1',
    url: 'https://raw.githubusercontent.com/justadudewhohacks/face-api.js-models/master/weights/tiny_face_detector_model-shard1',
    expectedSize: '~190 KB'
  },
  {
    name: 'face_expression_model-weights_manifest.json',
    url: 'https://raw.githubusercontent.com/justadudewhohacks/face-api.js-models/master/weights/face_expression_model-weights_manifest.json',
    expectedSize: '~1 KB'
  },
  {
    name: 'face_expression_model-shard1',
    url: 'https://raw.githubusercontent.com/justadudewhohacks/face-api.js-models/master/weights/face_expression_model-shard1',
    expectedSize: '~1.1 MB'
  }
];

function downloadFile(url, filepath, expectedSize) {
  return new Promise((resolve, reject) => {
    console.log(`\nDownloading ${path.basename(filepath)}...`);
    console.log(`Expected size: ${expectedSize}`);
    
    const file = fs.createWriteStream(filepath);
    
    https.get(url, (response) => {
      // Handle redirects
      if (response.statusCode === 301 || response.statusCode === 302) {
        file.close();
        fs.unlinkSync(filepath);
        return downloadFile(response.headers.location, filepath, expectedSize)
          .then(resolve)
          .catch(reject);
      }
      
      if (response.statusCode !== 200) {
        file.close();
        fs.unlinkSync(filepath);
        reject(new Error(`HTTP ${response.statusCode}: ${response.statusMessage}`));
        return;
      }
      
      const totalSize = parseInt(response.headers['content-length'], 10);
      let downloadedSize = 0;
      
      response.on('data', (chunk) => {
        downloadedSize += chunk.length;
        const percent = totalSize ? ((downloadedSize / totalSize) * 100).toFixed(1) : '?';
        process.stdout.write(`\r  Progress: ${percent}% (${(downloadedSize / 1024).toFixed(1)} KB)`);
      });
      
      response.pipe(file);
      
      file.on('finish', () => {
        file.close();
        const stats = fs.statSync(filepath);
        const sizeKB = (stats.size / 1024).toFixed(1);
        const sizeMB = (stats.size / (1024 * 1024)).toFixed(2);
        
        console.log(`\n  ✓ Downloaded: ${sizeKB} KB (${sizeMB} MB)`);
        
        // Verify file size is reasonable
        if (stats.size < 1000 && filepath.includes('shard1')) {
          console.warn(`  ⚠ WARNING: File seems too small! Expected ${expectedSize}`);
        }
        
        resolve();
      });
    }).on('error', (err) => {
      file.close();
      if (fs.existsSync(filepath)) {
        fs.unlinkSync(filepath);
      }
      reject(err);
    });
  });
}

async function downloadModels() {
  console.log('='.repeat(60));
  console.log('Face-API.js Model Downloader');
  console.log('='.repeat(60));
  console.log(`\nModels will be saved to: ${modelsDir}`);
  console.log('\nStarting downloads...\n');
  
  const results = [];
  
  for (const modelFile of modelFiles) {
    const filepath = path.join(modelsDir, modelFile.name);
    
    try {
      await downloadFile(modelFile.url, filepath, modelFile.expectedSize);
      results.push({ name: modelFile.name, success: true });
    } catch (error) {
      console.error(`\n  ✗ Error: ${error.message}`);
      results.push({ name: modelFile.name, success: false, error: error.message });
    }
  }
  
  console.log('\n' + '='.repeat(60));
  console.log('Download Summary:');
  console.log('='.repeat(60));
  
  const successful = results.filter(r => r.success);
  const failed = results.filter(r => !r.success);
  
  successful.forEach(r => {
    console.log(`✓ ${r.name}`);
  });
  
  if (failed.length > 0) {
    console.log('\nFailed downloads:');
    failed.forEach(r => {
      console.log(`✗ ${r.name}: ${r.error}`);
    });
    console.log('\nPlease try downloading manually from:');
    console.log('https://github.com/justadudewhohacks/face-api.js-models/tree/master/weights');
  }
  
  if (successful.length === modelFiles.length) {
    console.log('\n✓ All models downloaded successfully!');
    console.log('\nYou can now run: npm run dev');
    console.log('The app will use these local model files.');
  } else if (successful.length > 0) {
    console.log(`\n⚠ Only ${successful.length}/${modelFiles.length} files downloaded.`);
    console.log('The app may not work correctly until all files are downloaded.');
  }
}

downloadModels().catch(console.error);


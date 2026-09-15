const { removeBackground } = require('@imgly/background-removal-node');
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');

const FRAMES_DIR = path.join(__dirname, 'public/frames');
const MASKS_DIR = path.join(__dirname, 'public/masks');

if (!fs.existsSync(MASKS_DIR)) {
  fs.mkdirSync(MASKS_DIR, { recursive: true });
}

async function processFrames() {
  const files = fs.readdirSync(FRAMES_DIR).filter(f => f.endsWith('.jpg')).sort();
  console.log(`Starting to process ${files.length} frames...`);
  
  const CONCURRENCY = 4;
  
  async function worker(workerId, fileQueue) {
    while (fileQueue.length > 0) {
      const { file, index } = fileQueue.shift();
      const maskFile = file.replace('.jpg', '.png');
      const maskPath = path.join(MASKS_DIR, maskFile);
      
      if (fs.existsSync(maskPath)) continue;

      const inputPath = path.join(FRAMES_DIR, file);
      const fileUrl = pathToFileURL(inputPath).href;
      
      try {
        const start = Date.now();
        const blob = await removeBackground(fileUrl, { model: 'small' });
        const buffer = Buffer.from(await blob.arrayBuffer());
        fs.writeFileSync(maskPath, buffer);
        console.log(`[Worker ${workerId}] [${index+1}/${files.length}] Processed ${file} in ${Date.now() - start}ms`);
      } catch (err) {
        console.error(`[Worker ${workerId}] Error processing ${file}:`, err);
      }
    }
  }

  const queue = files.map((file, index) => ({ file, index }));
  const workers = [];
  for (let i = 0; i < CONCURRENCY; i++) {
    workers.push(worker(i + 1, queue));
  }
  
  await Promise.all(workers);
  console.log('All masks generated!');
}

processFrames();

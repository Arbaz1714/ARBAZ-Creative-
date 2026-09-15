const { removeBackground } = require('@imgly/background-removal-node');
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');

async function processMask() {
  const inputPath = path.join(__dirname, 'public/frames/frame_00001.jpg');
  const outputPath = path.join(__dirname, 'public/test_mask.png');
  
  const fileUrl = pathToFileURL(inputPath).href;
  console.log('Processing:', fileUrl);
  
  try {
    const blob = await removeBackground(fileUrl);
    const arrayBuffer = await blob.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    
    fs.writeFileSync(outputPath, buffer);
    console.log('Successfully saved to', outputPath);
  } catch (error) {
    console.error('Error:', error);
  }
}

processMask();

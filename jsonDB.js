const fs = require('fs');
const path = require('path');

// Define data folder and JSON file inside backend/
const dataDir = path.join(__dirname, 'data');
const DATA_FILE = path.join(dataDir, 'campaigns.json');

// Create /data folder automatically if it doesn't exist
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir);
}

// Read all campaigns
function readData() {
  if (!fs.existsSync(DATA_FILE)) {
    return [];
  }
  const data = fs.readFileSync(DATA_FILE, 'utf8');
  return data ? JSON.parse(data) : [];
}

// Write updated campaigns
function writeData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
}

module.exports = { readData, writeData };

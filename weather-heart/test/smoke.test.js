const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');

const htmlPath = path.resolve(__dirname, '..', 'index.html');

if (!fs.existsSync(htmlPath)) {
  console.error('index.html not found at', htmlPath);
  process.exit(1);
}

const html = fs.readFileSync(htmlPath, 'utf8');
const dom = new JSDOM(html);
const { document } = dom.window;

function assert(cond, msg) {
  if (!cond) {
    console.error('SMOKE TEST FAILED:', msg);
    process.exit(1);
  }
}

// Check required DOM nodes referenced by script.js
assert(document.getElementById('heartContainer') !== null, '#heartContainer is missing');
assert(document.getElementById('heart') !== null, '#heart is missing');
assert(document.getElementById('weatherCursor') !== null, '#weatherCursor is missing');
assert(document.querySelector('.weather-btn') !== null, 'No .weather-btn found');

console.log('Smoke test passed: required DOM elements present.');
process.exit(0);

'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');

test('camera tracks are stopped when leaving camera mode', () => {
  assert.match(html, /function stopCamera\(\)[\s\S]*?cameraStream\.getTracks\(\)\.forEach\(track => track\.stop\(\)\)/);
  assert.match(html, /function startDemo\(\)\s*\{\s*stopCamera\(\)/);
  assert.match(html, /imageUpload\.addEventListener\("change",[\s\S]*?stopCamera\(\)/);
  assert.match(html, /window\.addEventListener\("pagehide", stopCamera\)/);
});

test('late camera permission results are discarded after a source switch', () => {
  assert.match(html, /let cameraRequestId = 0/);
  assert.match(html, /if \(requestId !== cameraRequestId\)[\s\S]*?stream\.getTracks\(\)\.forEach\(track => track\.stop\(\)\)/);
  assert.match(html, /if \(!navigator\.mediaDevices\?\.getUserMedia\)/);
});

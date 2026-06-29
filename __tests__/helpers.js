const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');

function loadPage(filename) {
  const filePath = path.resolve(__dirname, '..', filename);
  const html = fs.readFileSync(filePath, 'utf-8');
  const dom = new JSDOM(html);
  return dom.window.document;
}

module.exports = { loadPage };

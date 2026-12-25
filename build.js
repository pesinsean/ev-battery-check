// Copies the CSV files in data/ into data.js, so the page works without a server. Run: node build.js
const fs = require('fs'),
  path = require('path');

const cell = (v) => (v === '' ? null : /^-?\d+(\.\d+)?$/.test(v) ? Number(v) : v);

function parse(text) {
  const rows = text
    .trim()
    .split('\n')
    .map((line) => [...(line + ',').matchAll(/("([^"]*)"|[^,]*),/g)].map((m) => m[2] ?? m[1]));
  const head = rows.shift();
  return rows.map((r) => Object.fromEntries(head.map((h, i) => [h, cell(r[i] ?? '')])));
}

function render() {
  const names = ['prices', 'demand', 'minerals', 'chemistries'];
  const all = Object.fromEntries(
    names.map((n) => [n, parse(fs.readFileSync(path.join(__dirname, 'data', n + '.csv'), 'utf8'))]),
  );
  return (
    '// Made by build.js from the CSV files in data/. Edit those, not this file.\n' +
    `const BatteryData = ${JSON.stringify(all, null, 2)};\n` +
    "if (typeof module !== 'undefined') module.exports = BatteryData;\n"
  );
}

if (require.main === module) {
  fs.writeFileSync(path.join(__dirname, 'data.js'), render());
  console.log('wrote data.js');
}
module.exports = { parse, render };

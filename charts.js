// Draws the four charts in paper/paper.md from the CSV files in data/. Run: node charts.js
const fs = require('fs'),
  path = require('path'),
  { parse } = require('./build.js');

const W = 760,
  H = 400,
  BOX = { left: 62, right: 16, top: 78, bottom: 40 },
  BLUE = '#1b3fc4',
  RED = '#d1331a',
  INK = '#15171d',
  GRAY = '#535866',
  num = (v) => v.toLocaleString('en-US');

const read = (name) => parse(fs.readFileSync(path.join(__dirname, 'data', name + '.csv'), 'utf8'));
const text = (x, y, s, o = '') => `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" ${o}>${s}</text>`;

function frame({ title, unit, series = [], max, step, body }) {
  const y = (v) => BOX.top + (1 - v / max) * (H - BOX.top - BOX.bottom);
  let grid = '';
  for (let v = 0; v <= max; v += step)
    grid +=
      `<line x1="${BOX.left}" x2="${W - BOX.right}" y1="${y(v)}" y2="${y(v)}" stroke="#d9dce4"/>` +
      text(BOX.left - 8, y(v) + 4, num(v), `text-anchor="end" fill="${GRAY}"`);
  const key = series
    .map(([name, color], i) => `<rect x="${W - 330 + i * 165}" y="39" width="12" height="12" fill="${color}"/>` + text(W - 312 + i * 165, 50, name))
    .join('');
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${title}" font-family="Helvetica, Arial, sans-serif" font-size="13" fill="${INK}">` +
    `<rect width="${W}" height="${H}" fill="#fff"/>` +
    text(16, 26, title, 'font-size="18" font-weight="700"') +
    text(16, 50, unit, `fill="${GRAY}"`) +
    `${key}${grid}${body(y)}</svg>\n`
  );
}

// One group of bars for each row; get(row) returns [value, label] for each series, or null for no data.
function bars({ rows, name, get, series, ...rest }) {
  const slot = (W - BOX.left - BOX.right) / rows.length,
    width = Math.min(46, (slot * 0.76) / series.length);
  return frame({
    series: series.length > 1 ? series : [],
    ...rest,
    body: (y) =>
      rows
        .map((r, i) => {
          const mid = BOX.left + slot * (i + 0.5);
          return (
            get(r)
              .map((cell, j) => {
                const x = mid + (j - series.length / 2) * width + 1;
                if (!cell) return text(x + width / 2 - 1, y(0) - 6, 'n/a', `text-anchor="middle" fill="${GRAY}"`);
                const [v, label] = cell;
                return (
                  `<rect x="${x.toFixed(1)}" y="${y(v).toFixed(1)}" width="${(width - 2).toFixed(1)}" height="${(y(0) - y(v)).toFixed(1)}" fill="${series[j][1]}"/>` +
                  text(x + width / 2 - 1, y(v) - 6, label, 'text-anchor="middle" stroke="#fff" stroke-width="4" paint-order="stroke"')
                );
              })
              .join('') + text(mid, H - 16, r[name], 'text-anchor="middle"')
          );
        })
        .join(''),
  });
}

function draw() {
  return {
    'minerals-per-car': bars({
      title: 'Minerals in an electric and a conventional car',
      unit: 'Kilograms per vehicle',
      rows: read('vehicle_minerals'),
      name: 'mineral',
      series: [['Electric', BLUE], ['Conventional', RED]],
      get: (r) => [r.electric_kg, r.conventional_kg].map((v) => [v, String(v)]),
      max: 80,
      step: 20,
    }),
    prices: bars({
      title: 'Lithium-ion battery pack price',
      unit: '2026 dollars per kilowatt-hour',
      rows: read('prices'),
      name: 'year',
      series: [['Price', BLUE]],
      get: (r) => [[r.price_2026usd_per_kwh, num(r.price_2026usd_per_kwh)]],
      max: 900,
      step: 300,
    }),
    reserves: bars({
      title: 'World resources and reserves, 2026',
      unit: 'Million metric tons',
      rows: read('minerals'),
      name: 'mineral',
      series: [['Resources', RED], ['Reserves', BLUE]],
      get: (r) => [r.resources_2026_mt, r.reserves_2026_mt].map((v) => v && [v, num(v)]),
      max: 2000,
      step: 500,
    }),
    demand: bars({
      title: 'Electric vehicle battery demand',
      unit: 'Gigawatt-hours a year, rounded by the source',
      rows: read('demand').filter((r) => r.status === 'actual'),
      name: 'year',
      series: [['Demand', BLUE]],
      get: (r) => [[r.ev_battery_gwh, num(r.ev_battery_gwh)]],
      max: 1500,
      step: 500,
    }),
  };
}

if (require.main === module) {
  const out = path.join(__dirname, 'paper', 'charts');
  fs.mkdirSync(out, { recursive: true });
  for (const [name, svg] of Object.entries(draw())) fs.writeFileSync(path.join(out, name + '.svg'), svg);
  console.log('wrote 4 charts');
}
module.exports = { draw };

// Run: node tests/battery.test.js
const assert = require('assert'),
  fs = require('fs'),
  path = require('path'),
  B = require('../battery.js'),
  build = require('../build.js');
const read = (f) => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
const flat = (s) => s.replace(/\\/g, '').replace(/\s+/g, ' ');
const near = (a, b, tol) => assert.ok(Math.abs(a - b) <= tol, `${a} vs ${b}`);
const t = (name, f) => {
  f();
  console.log('ok', name);
};

t('data.js matches the CSV files', () => assert.strictEqual(read('data.js'), build.render()));

t('the edited paper uses the same numbers as the page', () => {
  const paper = flat(read('paper/paper.md')),
    minerals = Object.fromEntries(B.D.minerals.map((m) => [m.mineral, m.reserves_2026_mt])),
    row = (year) => B.D.demand.find((r) => r.year === year);
  assert.strictEqual(B.price(2026), 117);
  assert.deepStrictEqual(minerals, { Cobalt: 12, Nickel: 140, Lithium: 37, Graphite: 310, Copper: 980, Manganese: 1800 });
  assert.deepStrictEqual([row(2022).ev_battery_gwh, row(2025).ev_battery_gwh], [550, 1200]);
  assert.deepStrictEqual([row(2022).lfp_share_pct, row(2025).lfp_share_pct], [30, 55]);
  for (const s of [
    'about 10% lower than that projection',
    'rose 5% in 2026, to $117/kWh in 2026 dollars',
    'lithium (37 million metric tons), cobalt (12 million), nickel (more than 140 million), and graphite (310 million)',
    'manganese (1.8 billion) and copper (980 million)',
    'about 550 gigawatt-hours in 2022 to about 1,200 in 2025',
    'just under 30% of EV batteries in 2022 to over 55% in 2025',
  ])
    assert.ok(paper.includes(s), s);
});

t('the CSV reader handles quotes, blanks and numbers', () =>
  assert.deepStrictEqual(build.parse('a,b,c\n1,"x, y",\n'), [{ a: 1, b: 'x, y', c: null }]));

t('forecast converts to 2026 dollars, worked by hand', () => {
  near(B.forecast[2025], (113 * 152) / 139, 1e-9);
  assert.strictEqual(Math.round(B.forecast[2025]), 124);
  assert.strictEqual(Math.round(B.forecast[2030]), 87);
});

t('the conversion rate agrees with other years', () => {
  // The paper's chart prints these prices in 2023 dollars. Rounding allows about 1%.
  for (const [year, usd2023] of [[2013, 780], [2016, 345], [2019, 183], [2022, 161]])
    near(B.price(year) / usd2023, 152 / 139, 0.011);
});

t('price results quoted on the page', () => {
  assert.strictEqual(Math.round((1 - B.price(2025) / B.forecast[2025]) * 100), 10);
  assert.strictEqual(Math.round((B.price(2026) / B.price(2025) - 1) * 100), 5);
  near(B.paceNeeded, -0.07, 0.001);
  near(B.paceSince2023, -0.084, 0.001);
  near(B.priceIn(2030, B.paceNeeded), B.forecast[2030], 1e-9);
});

t('cobalt runs short first, worked by hand', () => {
  const now = B.limit();
  assert.strictEqual(now.mineral, 'Cobalt');
  near(now.millionCars, 12e9 / 13.3 / 1e6, 1e-6);
});

t('without cobalt, lithium runs short first', () => {
  const lfp = B.limit({ battery: 'lfp' });
  assert.strictEqual(lfp.mineral, 'Lithium');
  near(lfp.millionCars, 37e9 / 8.9 / 1e6, 1e-6);
  const gone = B.carsByMineral({ battery: 'lfp' }).filter((m) => m.millionCars === null);
  assert.deepStrictEqual(gone.map((m) => m.mineral), ['Cobalt', 'Nickel', 'Manganese']);
});

t('using half the reserves builds half the cars', () =>
  near(B.limit({ share: 0.5 }).millionCars, B.limit().millionCars / 2, 1e-9));

t('reserve changes quoted in the scorecard', () => {
  const change = Object.fromEntries(
    B.D.minerals.map((m) => [m.mineral, Math.round((m.reserves_2026_mt / m.reserves_2024_mt - 1) * 100)]),
  );
  assert.deepStrictEqual(change, { Cobalt: 9, Nickel: 8, Lithium: 32, Graphite: 11, Copper: -2, Manganese: -5 });
});

t('demand more than doubled from 2022 to 2025', () => {
  const gwh = (y) => B.D.demand.find((r) => r.year === y).ev_battery_gwh;
  assert.ok(gwh(2025) / gwh(2022) > 2);
});

t('cell weight, worked by hand', () => assert.strictEqual(B.cellWeight(75, 50), 1500));

t('every quote is word for word in the 2024 paper', () => {
  const paper = flat(read('paper/original-2024.md'));
  let n = 0;
  for (const f of ['index.html', 'README.md', 'paper/changes.md'])
    for (const [, quote] of flat(read(f)).matchAll(/“([^”]+)” \(Pesin/g)) {
      assert.ok(paper.includes(quote), `${f}: ${quote}`);
      n++;
    }
  assert.ok(n >= 5);
});

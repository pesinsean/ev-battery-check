/* global BatteryData */
// The math behind the page: forecast in today's dollars, 2030 prices, mineral limits and cell weight.
const Battery = (() => {
  const D = typeof BatteryData !== 'undefined' ? BatteryData : require('./data.js');
  const price = (year) => D.prices.find((r) => r.year === year).price_2026usd_per_kwh;

  // The paper's prices are in 2023 dollars. BloombergNEF's 2023 price is $139 in 2023 dollars
  // and $152 in 2026 dollars, so the ratio of the two converts one to the other.
  const PAPER = { 2023: 139, 2025: 113, 2030: 80 };
  const TO_2026_DOLLARS = price(2023) / PAPER[2023];
  const forecast = Object.fromEntries(
    Object.entries(PAPER).map(([year, usd]) => [year, usd * TO_2026_DOLLARS]),
  );

  // Average change per year between two prices, as a fraction.
  const pace = (from, to, years) => (to / from) ** (1 / years) - 1;
  const paceSince2023 = pace(price(2023), price(2026), 3);
  const paceNeeded = pace(price(2026), forecast[2030], 4);
  const priceIn = (year, yearlyChange) => price(2026) * (1 + yearlyChange) ** (year - 2026);

  // How many cars, in millions, each mineral's reserves could supply. Million tonnes x 1e9 kg / kg per car / 1e6.
  // An iron (LFP) car is treated as the same car with no cobalt, nickel or manganese.
  function carsByMineral({ battery = 'nmc', year = 2026, share = 1 } = {}) {
    return D.minerals.map((m) => ({
      mineral: m.mineral,
      millionCars:
        battery === 'lfp' && m.in_lfp_cell === 'no'
          ? null
          : (m[`reserves_${year}_mt`] * share * 1000) / m.kg_per_nmc_car,
    }));
  }
  const limit = (options) =>
    carsByMineral(options)
      .filter((m) => m.millionCars !== null)
      .reduce((a, b) => (b.millionCars < a.millionCars ? b : a));

  // Weight of the cells alone, in kg, at the best energy per kilogram each source reports.
  const cellWeight = (kwh, whPerKg) => (kwh * 1000) / whPerKg;

  return { D, price, forecast, pace, paceSince2023, paceNeeded, priceIn, carsByMineral, limit, cellWeight };
})();
if (typeof module !== 'undefined') module.exports = Battery;

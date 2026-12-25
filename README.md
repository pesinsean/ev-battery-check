# EV battery check

[![Test](https://github.com/pesinsean/ev-battery-check/actions/workflows/test.yml/badge.svg)](https://github.com/pesinsean/ev-battery-check/actions/workflows/test.yml)

In May 2024 I wrote an undergraduate paper on the future of lithium-ion batteries in electric cars. This checks it against what happened by December 2026.

**Answer:** the paper was right that lithium-ion would stay on top, and packs got cheaper faster than the forecast it cited. It underrated cobalt-free batteries, which made up more than half of new electric vehicle batteries in 2025.

**[Open the interactive page](https://pesinsean.github.io/ev-battery-check/)**

[![The EV battery check page: a chart of battery pack prices against the forecast in the paper](docs/screenshot.png)](https://pesinsean.github.io/ev-battery-check/)

## Background

I wrote the paper on my own for an economics independent study (ECON 450) at Hobart and William Smith Colleges, and submitted it in May 2024. The original text is in [paper/original-2024.md](paper/original-2024.md). [paper/paper.md](paper/paper.md) is the same paper with small edits from December 2026, all listed in [paper/changes.md](paper/changes.md). The page, data and tests are new.

## Check against published numbers

- **Price.** The 2025 forecast works out to $124 per kilowatt-hour in 2026 dollars. The real price was $111. It rose to $117 in 2026, so prices now have to fall about 7% a year to reach the 2030 forecast.
- **Minerals.** If every car used a battery with cobalt, cobalt would run short first, after about 900 million cars. Without cobalt, lithium runs short first, after about 4.2 billion.
- **Demand.** Electric vehicles used 550 gigawatt-hours of batteries in 2022 and about 1,200 in 2025.

## What's here

| File | What it does |
|---|---|
| `paper/paper.md` | The paper, with small edits from December 2026 that add newer data and correct errors |
| `paper/original-2024.md` | The paper's text as submitted in May 2024 |
| `paper/changes.md` | Every edit, and what was checked |
| `data/` | Prices, demand, mineral reserves and battery types, as CSV files |
| `build.js` | Copies the CSV files into `data.js` |
| `battery.js` | Converts the forecast to 2026 dollars, projects prices, and works out mineral limits and cell weight |
| `index.html` | The interactive page. Open it in a browser |
| `tests/battery.test.js` | Checks the math, every result above, that the paper uses the same numbers, and that quotes match the 2024 paper word for word |

## Run the tests

```bash
node tests/battery.test.js
```

The tests need Node.js (CI uses version 22) and no packages.

CI also checks the JavaScript with ESLint. To do the same, run `npm ci` and then `npm run lint`.

## Method and limits

- **Dollars.** The forecast was in 2023 dollars. BloombergNEF's 2023 price is $139 in 2023 dollars and $152 in 2026 dollars, so the forecast is scaled by 152/139.
- **Mineral limits** divide world reserves by the kilograms in one car with a 75 kWh NMC battery. They assume every ton goes into cars, with no recycling. The page lets you lower that share.
- **An LFP car** is treated as the same car with no cobalt, nickel or manganese. In practice its lithium, graphite and copper would differ a little.
- **Reserves aren't fixed.** They grow with exploration and higher prices. The limits compare minerals with each other and don't predict when anything runs out.
- **Demand and LFP shares** are rounded, because the source gives them as nearly, about or more than.
- **How sources were read.** BloombergNEF's releases and the U.S. Geological Survey tables were read directly. The International Energy Agency and National Renewable Energy Laboratory figures were read through a web reading tool. The kilograms per car match a published copy of the agency's chart, not its data file.
- **Charts.** Four of the original paper's five charts were built from Statista spreadsheets, and Statista limits who can republish its paid data. The charts are left out of both versions, with a note where each one was.

## Sources

- BloombergNEF, battery price releases, [December 2026](https://about.bnef.com/insights/clean-transport/battery-pack-prices-rise-5-to-117-per-kilowatt-hour-as-storage-demand-and-policy-changes-push-up-costs-bloombergnef/) and [November 2023](https://about.bnef.com/insights/clean-energy/lithium-ion-battery-pack-prices-hit-record-low-of-139-kwh/)
- International Energy Agency, Global EV Outlook [2023](https://www.iea.org/reports/global-ev-outlook-2023/trends-in-batteries), [2024](https://www.iea.org/reports/global-ev-outlook-2024/trends-in-electric-vehicle-batteries), [2025](https://www.iea.org/reports/global-ev-outlook-2025/electric-vehicle-batteries) and [2026](https://www.iea.org/reports/global-ev-outlook-2026/electric-vehicle-batteries) (CC BY 4.0). The [2026 summary](https://www.iea.org/reports/global-ev-outlook-2026/executive-summary) puts electric car sales at over 20 million, about a quarter of all new cars, which gives the 80 million a year on the page
- International Energy Agency, [minerals used in electric cars](https://www.iea.org/data-and-statistics/charts/minerals-used-in-electric-cars-compared-to-conventional-cars) (2021, CC BY 4.0)
- U.S. Geological Survey, Mineral Commodity Summaries 2019, 2024 and [2026](https://pubs.usgs.gov/publication/mcs2026)
- National Renewable Energy Laboratory, [Grid-Scale Energy Storage Technologies Primer](https://doi.org/10.2172/1808490) (2021)

Built with Claude.

## License

The code, tests and web page are under the MIT license. See [LICENSE](LICENSE). Everything in `paper/` is under CC BY 4.0. See [paper/LICENSE](paper/LICENSE). The figures in `data/` belong to the sources listed above.

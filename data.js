// Made by build.js from the CSV files in data/. Edit those, not this file.
const BatteryData = {
  "prices": [
    {
      "year": 2013,
      "price_2026usd_per_kwh": 852
    },
    {
      "year": 2014,
      "price_2026usd_per_kwh": 756
    },
    {
      "year": 2015,
      "price_2026usd_per_kwh": 489
    },
    {
      "year": 2016,
      "price_2026usd_per_kwh": 376
    },
    {
      "year": 2017,
      "price_2026usd_per_kwh": 281
    },
    {
      "year": 2018,
      "price_2026usd_per_kwh": 231
    },
    {
      "year": 2019,
      "price_2026usd_per_kwh": 200
    },
    {
      "year": 2020,
      "price_2026usd_per_kwh": 174
    },
    {
      "year": 2021,
      "price_2026usd_per_kwh": 164
    },
    {
      "year": 2022,
      "price_2026usd_per_kwh": 175
    },
    {
      "year": 2023,
      "price_2026usd_per_kwh": 152
    },
    {
      "year": 2024,
      "price_2026usd_per_kwh": 122
    },
    {
      "year": 2025,
      "price_2026usd_per_kwh": 111
    },
    {
      "year": 2026,
      "price_2026usd_per_kwh": 117
    }
  ],
  "demand": [
    {
      "year": 2021,
      "ev_battery_gwh": 330,
      "lfp_share_pct": null,
      "status": "actual",
      "how_the_source_says_it": "about 330 GWh"
    },
    {
      "year": 2022,
      "ev_battery_gwh": 550,
      "lfp_share_pct": 30,
      "status": "actual",
      "how_the_source_says_it": "550 GWh; LFP just under 30%"
    },
    {
      "year": 2023,
      "ev_battery_gwh": 750,
      "lfp_share_pct": 40,
      "status": "actual",
      "how_the_source_says_it": "more than 750 GWh; LFP more than 40%"
    },
    {
      "year": 2024,
      "ev_battery_gwh": 950,
      "lfp_share_pct": 50,
      "status": "actual",
      "how_the_source_says_it": "more than 950 GWh; LFP nearly 50%"
    },
    {
      "year": 2025,
      "ev_battery_gwh": 1200,
      "lfp_share_pct": 55,
      "status": "actual",
      "how_the_source_says_it": "1.2 TWh; LFP over 55%"
    },
    {
      "year": 2030,
      "ev_battery_gwh": 3000,
      "lfp_share_pct": null,
      "status": "projection",
      "how_the_source_says_it": "almost 3 TWh"
    }
  ],
  "minerals": [
    {
      "mineral": "Cobalt",
      "kg_per_nmc_car": 13.3,
      "in_lfp_cell": "no",
      "reserves_2019_mt": 6.9,
      "reserves_2024_mt": 11,
      "reserves_2026_mt": 12,
      "resources_2026_mt": 25
    },
    {
      "mineral": "Nickel",
      "kg_per_nmc_car": 39.9,
      "in_lfp_cell": "no",
      "reserves_2019_mt": 89,
      "reserves_2024_mt": 130,
      "reserves_2026_mt": 140,
      "resources_2026_mt": 350
    },
    {
      "mineral": "Lithium",
      "kg_per_nmc_car": 8.9,
      "in_lfp_cell": "yes",
      "reserves_2019_mt": 14,
      "reserves_2024_mt": 28,
      "reserves_2026_mt": 37,
      "resources_2026_mt": 150
    },
    {
      "mineral": "Graphite",
      "kg_per_nmc_car": 66.3,
      "in_lfp_cell": "yes",
      "reserves_2019_mt": 300,
      "reserves_2024_mt": 280,
      "reserves_2026_mt": 310,
      "resources_2026_mt": 800
    },
    {
      "mineral": "Copper",
      "kg_per_nmc_car": 53.2,
      "in_lfp_cell": "yes",
      "reserves_2019_mt": 830,
      "reserves_2024_mt": 1000,
      "reserves_2026_mt": 980,
      "resources_2026_mt": 1500
    },
    {
      "mineral": "Manganese",
      "kg_per_nmc_car": 24.5,
      "in_lfp_cell": "no",
      "reserves_2019_mt": 760,
      "reserves_2024_mt": 1900,
      "reserves_2026_mt": 1800,
      "resources_2026_mt": null
    }
  ],
  "chemistries": [
    {
      "battery": "Lithium-ion with nickel and cobalt (NMC)",
      "best_wh_per_kg": 265,
      "group": "lithium-ion",
      "source": "IEA 2026"
    },
    {
      "battery": "Sodium-sulfur",
      "best_wh_per_kg": 240,
      "group": "other",
      "source": "NREL 2021"
    },
    {
      "battery": "Lithium-ion with iron (LFP)",
      "best_wh_per_kg": 205,
      "group": "lithium-ion",
      "source": "IEA 2026"
    },
    {
      "battery": "Sodium-ion",
      "best_wh_per_kg": 175,
      "group": "other",
      "source": "IEA 2026"
    },
    {
      "battery": "Lead-acid",
      "best_wh_per_kg": 50,
      "group": "other",
      "source": "NREL 2021"
    },
    {
      "battery": "Flow battery",
      "best_wh_per_kg": 50,
      "group": "other",
      "source": "NREL 2021"
    }
  ]
};
if (typeof module !== 'undefined') module.exports = BatteryData;

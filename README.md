# VODA — Central Asia's water, live

**Live prototype:** https://dantiks.github.io/voda/

VODA is a people-owned water monitoring network for Central Asia: low-cost ground sensors, open satellite data and AI, shown on one live map with alerts in local languages (Kyrgyz, Uzbek, Tajik, Kazakh, Turkmen, Russian, English).

![VODA prototype](screenshot.png)

## What works today (prototype)
- **14 virtual river stations** on the Naryn, Syr Darya, Amu Darya, Chu, Zeravshan, Vakhsh, Panj, Talas, Kara Darya and Chirchik.
- **Real river discharge** from the Copernicus GloFAS hydrological model (via the Open-Meteo Flood API), loaded live in the browser.
- **15-year norm** (2011–2025) for every station and day of the year; each station is coloured by % of norm (normal / watch / alert).
- **Mountain snow depth** today in the Tien Shan and Pamir (Open-Meteo) — the water that feeds next summer's rivers.
- **Alerts in the local language** of each country, generated from the real data.
- 90-day chart of flow vs. norm for any station (click a dot on the map).

## What is not built yet
- VODA's own ground sensors (water level, flow, quality) — planned for Year 1.
- Drones (Year 2) and own satellites (Year 4+). The "Air" view only illustrates the plan.

GloFAS values are model estimates, not gauge measurements, and arrive with a delay of several days. That gap is exactly what VODA's ground sensors are meant to close.

## Data
- River discharge: Copernicus Emergency Management Service, GloFAS, via [Open-Meteo Flood API](https://open-meteo.com/en/docs/flood-api)
- Snow depth: [Open-Meteo Forecast API](https://open-meteo.com/)

Single self-contained `index.html`, no build step.

Author: Daniel Amanov, Bishkek, Kyrgyzstan.

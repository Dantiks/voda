# VODA — Central Asia's water, live

**Live prototype:** https://dantiks.github.io/voda/

VODA is a people-owned water monitoring network for Central Asia: low-cost ground sensors, open satellite data and AI, shown on one live map with alerts in local languages (Kyrgyz, Uzbek, Tajik, Kazakh, Turkmen, Russian, English).

![VODA prototype, light](screenshot.png)
![VODA prototype, dark](screenshot-dark.png)

## What works today (prototype)
- **14 virtual river stations** on the Naryn, Syr Darya, Amu Darya, Chu, Zeravshan, Vakhsh, Panj, Talas, Kara Darya and Chirchik.
- **Real river discharge** from the Copernicus GloFAS hydrological model (via the Open-Meteo Flood API), loaded live in the browser.
- **15-year norm** (2011–2025) for every station and day of the year, precomputed from GloFAS and embedded in the page; each station is coloured by % of norm (normal / watch / alert).
- **Mountain snow depth** today in the Tien Shan and Pamir (Open-Meteo) — the water that feeds next summer's rivers.
- **Alerts in the local language** of each country, generated from the real data.
- 90-day chart of flow vs. norm for any station (click a dot on the map).
- **90-day replay**: play or scrub the timeline and watch every station change colour day by day.
- Zoom and pan the map, click alerts or river rows to fly to a station, switch alert language (KY, UZ, TJ, KZ, TM, RU, EN).
- Light and dark theme (glass UI).

## Ask VODA — an open agentic website
VODA is also an **open agentic website** ([Worldwide Agentic Web MVP spec](https://github.com/cognizant-ai-labs/agentic-web/blob/main/docs/worldwide_agentic_web_mvp_spec.md)). Scroll down or click **✦ Ask VODA**, add your own LLM key in *AI model settings* (default: Otari, `alibaba/qwen3.8-flash`), and ask in any language:
- "How is the Chu river at Tokmok compared with normal?"
- "Which rivers are below norm right now?"
- "Show me the Syr Darya at Chinaz and how it changed over the last 3 months"
- "Write an SMS in Uzbek for farmers near Chinaz about the Syr Darya"

**Network** `voda_water` (`voda_water.hocon` → `voda_water.network.json`), runs in the visitor's browser:
- `voda_assistant` (front agent): answers only from the page's live data and moves the map.
- `alert_writer`: writes a short SMS-style water message in Kyrgyz, Uzbek, Tajik, Kazakh, Turkmen, Russian or English.

**Site actions** (`site-actions.js`, wrapping `App.page` in `js/app.js`, the same functions the page's own controls use):
| Action | Effect |
| --- | --- |
| `get_water_status` | read: all stations, % of norm, basin total, snow, alerts, sources |
| `get_station_history` | read: ~90 days of flow and norm for one station |
| `show_station` | write: fly the map to a station and open its chart |
| `show_date` | write: move the 90-day replay to a date |
| `set_alert_language` | write: show alerts in another language |
| `set_theme` | write: light or dark |

None is irreversible. **Other agent sites** can call `https://dantiks.github.io/voda/voda_water` and read `get_water_status` (public data only) through `bridge/action-bridge.html`.

The assistant sends your messages and the page's data to the LLM provider you choose. Your key stays in your browser. It cannot forecast droughts, send real SMS yet, or give official warnings, and says so.

Conformance: `node conformance/check_site.mjs https://dantiks.github.io/voda/` from the [agentic-web](https://github.com/cognizant-ai-labs/agentic-web) repo.

## What is not built yet
- VODA's own ground sensors (water level, flow, quality) — planned for Year 1.
- Drones (Year 2) and own satellites (Year 4+). The "Air" view only illustrates the plan.

GloFAS values are model estimates, not gauge measurements, and arrive with a delay of several days. That gap is exactly what VODA's ground sensors are meant to close.

## Data
- River discharge: Copernicus Emergency Management Service, GloFAS, via [Open-Meteo Flood API](https://open-meteo.com/en/docs/flood-api)
- Snow depth: [Open-Meteo Forecast API](https://open-meteo.com/)

Static site, no build step for the page: `index.html`, `js/app.js` (page), `js/voda-data.js` (stations, norms, data loading), `runtime/` (agent runtime from the agentify-website skill, unchanged). After editing `voda_water.hocon` or `agent-manifest.json`, rebuild with `node <agentify-website>/scripts/build_network.mjs voda_water.hocon --manifest agent-manifest.json`.

Author: Daniel Amanov, Bishkek, Kyrgyzstan.

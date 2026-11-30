# AquaWatch — Karnataka Water Intelligence & Citizen Platform

**Know Your Water. Protect Your Future.**

AquaWatch is an interactive public water-intelligence and participatory reporting web platform focused on lakes, rivers, reservoirs, and wetlands across **Karnataka, India** (including Bellandur, Varthur, Jakkur, Ulsoor, Sankey Tank, Hebbal, Madiwala, Kaikondrahalli, Agara, Hesaraghatta, Cauvery, Vrishabhavathi, Arkavathi, and Kabini).

Built with a clean, zero-backend modular architecture, the platform bridges official environmental monitoring benchmarks (CPCB / KSPCB) with transparent, geo-tagged citizen observations.

---

## Key Features

- **Hierarchical Basin Explorer:** Filter water bodies by **State → District → City/Taluk**, water body type (Lake, River, Reservoir, Wetland), ecological condition, and restoration status.
- **Interactive Geospatial Map:** Built with **Leaflet.js** and **Esri World Street Map** tiles, displaying color-coded markers (`Healthy`, `Moderate`, `Critical`) with quick-inspect popups and sidebar navigation.
- **Detailed Water Body Profiles:** Multi-tab dashboards covering basin history, catchment ecology, CPCB/KSPCB water quality parameters (`pH`, `Dissolved Oxygen`, `BOD`, `TDS`), documented issues, restoration milestones, and linked community reports.
- **Citizen Observation Reporting:** Interactive reporting modal allowing residents to log issues (sewage inflow, frothing, algal blooms, plastic dumping, encroachment) with optional photo evidence, auto-generated tracking IDs (`AQW-2026-XXXX`), and browser `localStorage` persistence. Unverified citizen submissions are explicitly labeled separately from verified agency datasets.
- **Restoration & Action Tracker:** Tracks ongoing, completed, and planned rejuvenation projects led by BDA, BWSSB, BBMP, KSPCB, and citizen lake trusts (such as the Jakkur constructed wetland model).
- **Water Knowledge Hub & Insights Dashboard:** Plain-language guides on cascading lake systems, eutrophication, CPCB water classes (A–E), a watershed quiz, and live **Chart.js** condition/issue breakdowns.

---

## Project Structure

```text
├── index.html   # Semantic layout, navigation views, profile tabs, and report/reader modals
├── style.css    # Responsive ocean-navy & aqua environmental UI theme
├── data.js      # Structured Karnataka basin dataset, restoration projects, articles & quiz
├── app.js       # Filtering engine, Leaflet map, Chart.js analytics, and report persistence
└── README.md    # Project documentation

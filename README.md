# CityPulse AI

A React + Vite smart-city dashboard prototype showing **simulated** urban traffic, air quality (AQI), and noise metrics across 5 sample zones.

> **Simulated Data Notice:** There is no backend, IoT sensor feed, database, or trained ML model in this repository. All traffic, AQI, and noise readings are generated in the browser using `Math.random()` inside `src/context/DataContext.jsx` (and updated every 3 seconds via a random walk). The **AI Insights** panel uses a simple arithmetic formula and `if/else` thresholds with a `setTimeout` delay — not a neural network or deep learning model. The **Local Sponsorships** cards and revenue figures (`₹18,500`, `68%`) in `src/components/AdPanel.jsx` are hardcoded mock UI elements.

## Problem

Urban monitoring dashboards often need an interactive UI prototype before live IoT sensors or backend APIs are wired up. CityPulse AI demonstrates a multi-view frontend control-room layout with interactive zone overrides, emergency simulation, and CSV export using client-side mock data.

## Features (from actual code)

- **Landing Page** (`src/components/LandingPage.jsx`): Intro screen linking to `/app`.
- **Simulated Operations Dashboard** (`src/components/Dashboard.jsx`): Average traffic/AQI KPIs, per-zone cards, alerts feed, and mock sponsorship cards (`src/components/AdPanel.jsx`).
- **Simulated Zone Grid Map** (`src/components/CityMap.jsx`): Static 4x3 CSS grid representing the 5 sample zones colored by status (`safe`, `warning`, `danger`).
- **Analytics & CSV Export** (`src/components/Analytics.jsx`): 7-day simulated area chart built with Recharts (`traffic`, `aqi`, `noise`), weekly high/low/average, print button, and CSV download.
- **Rule-Based Insights Demo** (`src/components/AIPanel.jsx`): Computes a simple score (`100 - (traffic * 0.4 + aqi * 0.3)`) and threshold-based recommendations from the selected zone's current simulated state.
- **Admin Control Panel** (`src/components/AdminPanel.jsx`): Manual zone override form and emergency mode toggle (freezes the random walk and sets all zones to `danger`).

## Tech Stack (from `package.json`)

- **Frontend:** React 19, Vite 8, React Router v7
- **Styling & Animation:** Tailwind CSS v4 (`@tailwindcss/vite`), Framer Motion, Lucide React
- **Charts:** Recharts (used in `Analytics.jsx`); `chart.js` and `react-chartjs-2` are listed in `package.json`
- **Linting:** Oxlint
- **Data / State:** React Context API (`src/context/DataContext.jsx`) with client-side `Math.random()` simulation

## Setup

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Limitations

- All data is **randomly generated client-side** (`Math.random()`) — refreshing the page generates a new dataset.
- **No real AI/ML:** `AIPanel.jsx` uses a linear formula and `if/else` rules inside a 2.5s `setTimeout`.
- **No live sensors or backend API:** Alerts, map status, historical trends, and sponsor metrics are all simulated in the browser.
- **Static map layout:** `CityMap.jsx` renders a CSS grid, not geographic map tiles.
- The **Calculate ROI** button on the landing page is currently static (no handler attached).

## Author

- **Khalid Ansari** (`khalidansari2707-spec`) — all commits in git history are under this account.

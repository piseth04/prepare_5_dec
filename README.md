# Reap Local

Reap Local is a responsive React trip planner for building a timed Siem Reap itinerary. It combines a 12-stop local experiences catalog with travel, meal, budget, currency, and traveler planning.

## Features

- Generate feasible itineraries from interests, hours, travelers, and budget
- Edit start times, transfers, meal breaks, and stop order
- Add or remove experiences from the local catalog
- Save named trips and recover the active draft in browser storage
- Use English or Khmer and estimate totals in USD or KHR
- Copy an itinerary or print/save it as a PDF
- Use local photos and fonts without a backend

## Requirements

- Node.js 20 or newer
- npm

## Run locally

From the repository root:

```powershell
npm ci
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## Available scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start the Vite development server |
| `npm test` | Run Node test suite |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |

## Verify a production build

```powershell
npm test
npm run build
npm run preview
```

## Project structure

```text
src/
  main.jsx          App shell and interface
  Generator.jsx     Trip recommendation workflow
  ScheduleFields.jsx Schedule controls
  trip.js           Catalog, scheduling, and recommendation logic
  summary.js        Clipboard and PDF summary formatting
  locale.js         English/Khmer and USD/KHR presentation
public/
  photos/           Bundled destination images
  fonts/            Bundled fonts
docs/
  PROJECT.md        Product requirements
  TASKS.md          Handoff and verification status
```

## Data and privacy

The app runs entirely in the browser. Saved trips, draft trips, language, currency, and exchange-rate preferences use `localStorage`.

Prices, activity durations, transfer times, and exchange rates are sample planning estimates. Operating hours, availability, routes, and community outcomes must be confirmed locally.

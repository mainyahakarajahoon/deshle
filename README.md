# Deshle 📍

A daily geography guessing game — Globle, but for Indian cities and towns.
One mystery city per day (same for everyone, resets at midnight IST); each
guess shows its distance and compass direction to the target, colored on a
heat scale. Static web app: React + Vite + TypeScript + Tailwind + Leaflet,
no backend, all state in localStorage.

## Run

```sh
npm install
npm run dev
```

## How it works

- **Dataset** — [src/data/cities.ts](src/data/cities.ts): ~450 cities/towns
  covering every state and UT, from metros to obscure district HQs. The same
  list powers autocomplete and the daily answer pool, so difficulty varies by
  design. `aliases` accepts old/alternate spellings (Bombay, Trichy, Ooty…).
- **Daily answer** — FNV-1a hash of the IST date indexes into `CITIES`.
  Deterministic; no randomness.
- **Map** — flat Leaflet map with an India state-boundary GeoJSON as the base
  layer (no tile layer, so no spoilers from place labels).
- **Distance** — haversine, in [src/lib/geo.ts](src/lib/geo.ts).
- **Persistence** — today's progress and lifetime stats (streaks, guess
  distribution) live in localStorage.
- **Modes** — Daily (default, feeds stats) and Practice (unlimited random
  rounds, no streak impact).

## Data integrity

```sh
npm run validate-cities
```

Checks every entry's coordinates fall inside its claimed state's polygon
(point-in-polygon against the bundled GeoJSON, ~13 km tolerance for coastal
towns) and flags duplicate name+state pairs.

Map data: [udit-001/india-maps-data](https://github.com/udit-001/india-maps-data)
(Survey of India basemap), with a hand-added Kavaratti island polygon for
Lakshadweep.

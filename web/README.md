# Coop's Pro Window Cleaning — Marketing Website

Conversion-optimised marketing site + instant quote generator for Coop's Pro
Window Cleaning (Greater Toronto Area). Built per the project PRD.

## Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 (CSS-first config) |
| Animations | Framer Motion |
| Map | React-Leaflet + OpenStreetMap (no API key required) |
| Email | Resend (graceful fallback when no key) |
| PDF | jsPDF (client-side branded quote PDF) |

## Getting started

```bash
npm install
cp .env.example .env.local   # optional — site works without it
npm run dev
```

Open http://localhost:3000

## Environment variables

All are **optional** — the site is fully functional out of the box.

- `RESEND_API_KEY` — enables real email delivery of contact & quote leads to
  `CoopsProWindowClean@outlook.com`. Without it, leads are logged server-side
  and forms still complete successfully.
- `NEXT_PUBLIC_SITE_URL` — used for canonical/OpenGraph tags.
- `NEXT_PUBLIC_MAPBOX_TOKEN` — reserved. The map currently uses free OSM tiles.

## Pages

- `/` — single-page scroll marketing site (12 sections: Hero, Social Proof,
  About, Services, Service Area Map, Process, Gallery + lightbox, Reviews
  carousel, Pricing, Contact form, Footer).
- `/quote` — 6-step quote wizard that calculates an estimate and generates a
  downloadable branded PDF, emailing the lead to the business.

## Notes / deviations from PRD

- **Map:** Implemented with React-Leaflet + OpenStreetMap tiles so it works
  without a paid Mapbox token. Includes the service-area polygon and a custom
  yellow pin. Swap to Mapbox later via `NEXT_PUBLIC_MAPBOX_TOKEN` if desired.
- **About before/after slider:** The supplied media are single result photos
  (not before/after pairs), so the About section shows a single "real results"
  image with caption instead of a draggable split slider.
- **PDF:** Uses jsPDF (client-side) rather than `@react-pdf/renderer` — no
  server dependency and instant download.

## Build

```bash
npm run build && npm start
```

Deploy to Vercel; set environment variables in the project dashboard.
```

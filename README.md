# Sotas

Sotas is a personal food review site built with Astro. Browse restaurant reviews, ratings, and locations on an interactive map.

**Live site:** [https://sotas.vercel.app](https://sotas.vercel.app)

## Getting started

Requires Node.js 22.23.4 or later.

```sh
npm install
npm run dev
```

## Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server. |
| `npm run build` | Build the static site in `dist/`. |
| `npm run preview` | Preview the production build locally. |

## Project structure

- `src/data/reviews.ts`: review data.
- `src/pages/`: the landing page and review pages.
- `src/components/`: shared components, including the map.
- `public/`: illustrations and other static assets.

The site is deployed on Vercel. The map uses Leaflet and OpenStreetMap tiles by default; set `PUBLIC_MAP_TILE_URL` to use a different tile provider.

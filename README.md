# Tress House

A hair extensions, wigs & hair-care storefront demo, built with **TypeScript + Vite** (no framework, just typed vanilla DOM code).

## Features

- 🔍 Live search by product name
- ↕️ Sort by price (low→high, high→low) or name
- 🎨 Texture quick-filters styled as a salon color-swatch ring
- 🛍️ Add to cart, change quantity, remove from cart
- 💰 Live cart subtotal/total, persisted in `localStorage`

## Project structure

```
tress-house/
├── index.html          # Vite entry HTML
├── src/
│   ├── main.ts          # wires everything together (event listeners, render loop)
│   ├── types.ts          # shared TypeScript types
│   ├── data.ts            # product catalog
│   ├── cart.ts             # CartStore class (state + localStorage + totals)
│   ├── filters.ts           # pure filter/sort logic
│   ├── render.ts             # DOM rendering functions
│   ├── format.ts              # price formatting + color helpers
│   ├── toast.ts                 # toast notification helper
│   └── style.css
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Getting started

```bash
npm install
npm run dev       # start local dev server
npm run build     # type-check + production build into dist/
npm run preview   # preview the production build locally
```

## Pushing to GitHub

From inside the `tress-house` folder:

```bash
git init
git add .
git commit -m "Initial commit: Tress House storefront"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

(Create the empty repo on GitHub first — no README/license, so there's nothing to conflict with — then run the commands above.)

### Deploying

`npm run build` outputs a static site to `dist/`. You can host that folder on GitHub Pages, Netlify, Vercel, or any static host. For GitHub Pages specifically, the simplest route is the `gh-pages` package or a small GitHub Actions workflow that runs `npm run build` and publishes `dist/`.

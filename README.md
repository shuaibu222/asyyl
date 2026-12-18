# Asyyl website

The source of [asyyl.com](https://asyyl.com), the public website of Asyyl.

Asyyl builds business software for Nigeria: Asyyl Energy (online), Windows apps for shops and restaurants that work without internet, and systems built for one company.
This site presents the two products in production, Asyyl SMS and Asyyl BMS, and the services offered.
It is a static site. It is exported to plain HTML and deployed on Cloudflare Pages.

## Features

- Five pages: home, Asyyl SMS (`/sms`), Asyyl BMS (`/bms`), services and contact.
- All copy lives in `content/*.ts`. This is the single source of truth. Components hold no words of their own.
- Brand, contact details and navigation come from one file, `content/site.ts`.
- Product pages are built from one shared component, `components/product/ProductPage.tsx`.
- Product screenshots are served as AVIF and WebP at fixed widths.
- `sitemap.xml` and `robots.txt` are generated from `app/sitemap.ts` and `app/robots.ts`.
- Static export only. There is no server code.

## Tech stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router, `output: "export"`) |
| UI | React 19, TypeScript 5 |
| Styling | Tailwind CSS 4, design tokens in `app/globals.css` |
| Motion | Motion 13 |
| Images | sharp (build-time image and OG image scripts) |
| Hosting | Cloudflare Pages |

## Getting started

### Requirements

- Node.js and npm. No version is pinned in the repo.

### Run locally

```powershell
npm install
npm run dev
```

The dev server runs at `http://localhost:3000`.

### Build the static site

```powershell
npm run build
```

The exported site is written to `out/`.

To preview the exported files exactly as they will be served:

```powershell
node scripts/serve-export.mjs
```

This serves `out/` at `http://localhost:4000`.

## Edit the content

Change words in `content/`, not in components.

| File | What it holds |
|---|---|
| `content/site.ts` | Brand name, tagline, contact links, navigation, calls to action |
| `content/home.ts` | Home page sections |
| `content/products.ts` | Asyyl SMS and Asyyl BMS pages |
| `content/services.ts` | Services page |
| `content/contact.ts` | Contact page |
| `content/clients.ts` | Client list shown on the home page |

The design rules for the site are in `docs/BRIEF.md`. Read it before changing layout or style.

## Deployment

The site is deployed on Cloudflare Pages as a static export.

- Build command: `npm run build`
- Output folder: `out`

## Helper scripts

| Script | What it does |
|---|---|
| `scripts/serve-export.mjs` | Serves `out/` locally on port 4000 |
| `scripts/prepare-images.mjs` | Converts raw screenshots into AVIF and WebP, using a manifest in `scripts/` |
| `scripts/og.mjs` | Renders `public/og.png` from the home page headline |
| `scripts/capture-review.mjs` | Takes review screenshots of every page with headless Chrome |
| `scripts/verify-product-moments.mjs` | Checks the product page sections in headless Chrome |

The two Chrome scripts expect Google Chrome at its default Windows install path.

## Project structure

```text
app/          Pages (home, sms, bms, services, contact), sitemap, robots, global styles
components/   Page sections, product page, shared UI parts
content/      All site copy and settings (single source of truth)
public/       Brand marks, fonts, product screenshots, OG image
assets/       Source font used only by the OG image script
scripts/      Image, OG and review helper scripts
docs/         Design brief, build tasks, review report and screenshots
```

## Licence

Proprietary. © 2026 Asyyl Technologies. All rights reserved.

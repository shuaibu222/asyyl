# asyyl.com: progress

## Status (19 Dec 2026)
- Design now matches energy.asyyl.com: Barlow Condensed titles, Barlow text, square corners, 3px black lines,
  black #111, white and grey #d9d9d9, text never grey. Titles are 1 to 3 words. Footer is black.
- The shared menu and footer use the flat Asyyl shield from asyyl-quote, white on the dark footer.
  The browser icon uses the tile from asyyl-license-studio. The share image uses the new flat mark and grey.
- Asyyl School is coming soon, organised into Academics, Finance and HR for nursery, primary and secondary schools.
- Part A build passed. All 10 pages (including 404) checked locally at desktop 1440px and phone 390px,
  with Barlow fonts, updated logo and browser icon, no horizontal overflow, image failures or page errors.
- Fonts are in the repo (public/fonts). Barlow has no naira sign and no Hausa hooked letters (ɓ ɗ ƙ ƴ),
  so a tiny "Hausa Naira" face (from the old Asyyl Sans, OFL) fills only those letters.
- Accents only on a product's own page and tile: Energy #ff5a3c, Shop #2563eb, Restaurant #e5383b, School #30a46c.
  Text on an accent is black or white at 4.5:1 or more. Restaurant red needs pure black (#000) to pass.
- /energy is the short page: name, one sentence, 4 rows, big button to https://energy.asyyl.com.
  Energy is an ONLINE system. Offline, USB and licence words now speak only of Shop and Restaurant.
- Share image: `node scripts/og.mjs` (letters drawn with opentype.js, so it looks the same on every PC).
- Pages: Home, /custom, /energy, /shop, /restaurant, /school (coming soon), /about, /contact, /privacy, 404.

## Next
0. Founder approved the Part A screenshots on 19 Dec 2026. Build the Shop, Restaurant and School sites
   locally in their respective projects. Get approval before deployment or domain changes.
1. Founder: have a lawyer read `content/privacy.ts` before launch. It now says where Energy data is kept
   (our server, one database per company, daily copy). Not decided yet: how long we keep Energy data after a customer stops.
2. Founder: send CAC number, office address and customer names (with their permission). None are on the site yet.
3. Restaurant app sidebar says "Restaurant Manager": rename to "Asyyl Restaurant" in `../asyyl-rms`, then retake its 5 screens.
4. When shop.asyyl.com (or restaurant, school) exists: in `content/products.ts` set `kind: "linked"` with a
   `website` block, like Energy. The full page then becomes the short page. No new component needed.
5. When Asyyl School is ready: set `status: "ready"`, add moments, questions and screenshots.

## Key decisions (16-18 Dec 2026)
- Each product gets its own website later. Its page here then becomes the short page (`LinkedProductPage`).
- Shop and Restaurant: offline on one Windows computer, daily backup to USB (customer's job), updates from
  Microsoft Store, one licence yearly or lifetime, no prices on the site (`content/buying.ts`).
- Custom systems (`/custom`): customer's own server, they get the source code. Build fee + yearly support.
- Never write "consulting" or buzzwords. Show the steps instead.

## Key facts
- Dev: `npm run dev` (port 3000). Build: `npm run build` to `out/`. Preview export: `node scripts/serve-export.mjs` (port 4000).
- Hosting: Cloudflare Pages, static export. Push to main = live in about a minute.
- All words in `content/*.ts`. Tokens and the few shared classes only in `app/globals.css`.
- Shared parts: `components/ui` (Section, Rows, Button, Logo, Arrow...), `components/product` (full and short page).
- Old docs (`docs/CODEX-TASKS.md`, `docs/REPORT.md`, `docs/review/`) are history of the old build.

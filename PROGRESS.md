# asyyl.com: progress

## Status (19 Dec 2026)
- Responsive cleanup (20 Dec 2026): the four linked product buttons fit on one line at 320, 360, 390, 480, 640, 768 and 1440px. Main static build and local browser checks passed.
- Design now matches energy.asyyl.com: Barlow Condensed titles, Barlow text, square corners, 3px black lines,
  black #111, white and grey #d9d9d9, text never grey. Titles are 1 to 3 words. Footer is black.
- The shared menu and footer use the flat Asyyl shield from asyyl-quote, white on the dark footer.
  The browser icon uses the tile from asyyl-license-studio. The share image uses the new flat mark and grey.
- Asyyl School is coming soon, organised into Academics, Finance and HR for nursery, primary and secondary schools.
- Part A build passed. All 10 pages (including 404) checked locally at desktop 1440px and phone 390px,
  with Barlow fonts, updated logo and browser icon, no horizontal overflow, image failures or page errors.
- Fonts are in the repo (public/fonts). Barlow has no naira sign and no Hausa hooked letters (ɓ ɗ ƙ ƴ),
  so a tiny "Hausa Naira" face (from the old Asyyl Sans, OFL) fills only those letters.
- Accents match the app logos and product websites: Energy #ff5a3c, Shop #059669, Restaurant #e5383b, School #9f1239.
  Shop and Restaurant use pure black text, School uses white text and a white WhatsApp button on maroon.
- The four websites were checked for colours, logos, navigation and WhatsApp consistency. Home tiles now use the flat product marks matching the sites and their colours. The corporate shield remains in the main menu and footer, with the tile favicon.
  Shop, Restaurant and School use their flat product marks in the header and white on the black footer, tile favicons, matching desktop navigation and mobile menus, and a link back to Asyyl.com. Their main-site product pages share the same WhatsApp message as each product website.
  All four passed local desktop 1440px and phone 390px/320px checks, including logo assets, mobile menus, keyboard handling, links and button contrast.
- All four product pages are short linked pages: name, summary, rows and a big button to the product's website.
  Energy is an online system. Shop and Restaurant are offline Windows apps. School is still coming soon.
- Part A was approved on 19 Dec 2026 and pushed to main (`b7c2a91`). The founder approved the Part B
  previews, then Shop, Restaurant and School were deployed and their custom domains connected.
  All three public sites returned HTTP 200 and their fonts and screenshots loaded at desktop 1440px and phone 390px.
  The product repositories contain their static sites (`../asyyl-shop/site`, `../asyyl-rms/site`, `../asyyl-school/site`).
  Restaurant's sidebar now says Asyyl Restaurant and the five new sample-data screenshots are in its product site.
- The final build passed. All four linked pages and their website buttons were checked locally at 1440px,
  390px and 320px, with no horizontal overflow. School retains its Coming soon label.
- Share image: `node scripts/og.mjs` (letters drawn with opentype.js, so it looks the same on every PC).
- Pages: Home, /custom, /energy, /shop, /restaurant, /school (coming soon), /about, /contact, /privacy, 404.

## Next
1. Founder: have a lawyer read `content/privacy.ts` before launch. It now says where Energy data is kept
   (our server, one database per company, daily copy). Not decided yet: how long we keep Energy data after a customer stops.
2. Founder: send CAC number, office address and customer names (with their permission). None are on the site yet.
3. When Asyyl School is ready: set its `status: "ready"` here and update the website at school.asyyl.com with the launch details and current screenshots.

## Key decisions (16-18 Dec 2026)
- Each product has its own website. Its page here is the short page (`LinkedProductPage`).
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

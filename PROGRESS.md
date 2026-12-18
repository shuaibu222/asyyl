# asyyl.com: progress

## Status (17 Dec 2026)
Asyyl Cloud dropped (founder, 17 Dec). Site now says: ready-made offline apps, or custom online systems.
Pages: Home, /custom, /energy, /shop, /restaurant, /school (coming soon), /about, /contact, /privacy, 404.
Old /sms, /bms, /services and /cloud removed (no redirects: the site had no real visitors).
Screenshots: 15 on Energy, Shop, Restaurant (PNG originals kept local only, not in git).
Lighthouse mobile (16 Dec, before the change): Home 92, Energy 95 speed; 100 accessibility, best practice, SEO.

## Next
0. Handed to Duet (18 Dec 2026), not started: `/energy` becomes a short page with a button to energy.asyyl.com, then the
   whole site takes the design of energy.asyyl.com (CSS in `../asyyl-energy/site/`): Barlow Condensed + Barlow,
   square corners, very big short titles, 3px lines, black #111, white and grey, text never grey.
1. Founder: have a lawyer read `content/privacy.ts` before launch. Confirm "how long we keep data".
2. Founder: send CAC number, office address and customer names (with their permission). None are on the site yet.
3. Restaurant app sidebar says "Restaurant Manager": rename to "Asyyl Restaurant" in `../asyyl-rms`, then retake its 5 screens.
4. When Asyyl School is ready: set `status: "ready"`, add moments, questions and screenshots.

## Key decisions (16-18 Dec 2026)
- Energy is an ONLINE system now (depot, filling station, CNG, LPG). The offline, USB and licence lines below are for
  Shop and Restaurant only. The site still says the old thing about Energy until the work above is done.
- Each product gets its own website later (shop.asyyl.com and so on). Then its page here becomes the same short page.
- No Asyyl Cloud, no sync. Apps are fully offline on one Windows computer. Updates from Microsoft Store.
- Backup: daily file copied to USB. The site says plainly the USB is the customer's job.
- Licence: yearly or lifetime, priced by features. No setup fee. No prices (`content/buying.ts`).
- Custom systems (`/custom`): customer's own server, they get the source code. Build fee + yearly support.
- Never write "consulting" or buzzwords. Show the steps instead.
- Black and white site. One accent per product, only on its page and tile (`[data-product]` in `app/globals.css`).
  Shop #2563eb and Restaurant #e5383b are the apps' own colours. School green. Energy changes from amber to #ff5a3c.
- No prices on the site. "How buying works": setup fee once + yearly licence by size (`content/buying.ts`).
- One template for all products: `app/[product]/page.tsx` + `components/product/ProductPage.tsx`.
  New product = one entry in `content/products.ts` + its accent in `app/globals.css`.

## Key facts
- Dev: `npm run dev` (port 3000). Build: `npm run build` to `out/`. Preview export: `node scripts/serve-export.mjs` (port 4000).
- Hosting: Cloudflare Pages, static export. Push to main = live in about a minute.
- All words in `content/*.ts`. Tokens only in `app/globals.css`. Share image: `node scripts/og.mjs`.
- Old docs (`docs/CODEX-TASKS.md`, `docs/REPORT.md`, `docs/review/`) are history of the old build.
- The Shop app folder is `../asyyl-shop` (the platform PROGRESS still says asyyl-business).

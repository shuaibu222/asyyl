# asyyl.com: progress

## Status (16 Dec 2026)
New Asyyl Cloud site built (plan approved 16 Dec). All pages live in code, pushed to main.
Pages: Home, /cloud, /energy, /shop, /restaurant, /school (coming soon), /about, /contact, /privacy, 404.
Old /sms, /bms, /services removed (no redirects: the site had no real visitors).
Lighthouse mobile: Home 92, Energy 95, Cloud 98 speed; 100 accessibility, best practice, SEO.

## Next
1. Screenshots: take fresh ones from Energy, Shop, Restaurant (demo data, light theme, 1440x900),
   run `node scripts/prepare-images.mjs` (add entries to `scripts/images.manifest.json`),
   then add `shot` to each product's hero and moments in `content/products.ts`. Founder approves first.
   Until then the pages show calm empty frames ("Screenshot coming").
2. Founder: have a lawyer read `content/privacy.ts` before launch. Confirm "how long we keep data".
3. Founder: new email (e.g. hello@asyyl.com) instead of asyylsms@gmail.com (`content/site.ts`).
4. When Asyyl School is ready: set `status: "ready"`, add moments, questions and screenshots.

## Key decisions (16 Dec 2026)
- Black and white site. One accent per product, only on its page and tile (`[data-product]` in `app/globals.css`).
  Shop #2563eb and Restaurant #e5383b are the apps' own colours. Energy amber and School green are new.
- No prices on the site. "How buying works": setup fee once + yearly licence by size (`content/buying.ts`).
- One template for all products: `app/[product]/page.tsx` + `components/product/ProductPage.tsx`.
  New product = one entry in `content/products.ts` + its accent in `app/globals.css`.
- Energy page claims only Depot and Filling-station features. CNG is "being added".
- Room left for later: a "Sign in" spot in the nav; `/account` kept free. No sign-in, payments or dashboard now.

## Key facts
- Dev: `npm run dev` (port 3000). Build: `npm run build` to `out/`. Preview export: `node scripts/serve-export.mjs` (port 4000).
- Hosting: Cloudflare Pages, static export. Push to main = live in about a minute.
- All words in `content/*.ts`. Tokens only in `app/globals.css`. Share image: `node scripts/og.mjs`.
- Old docs (`docs/CODEX-TASKS.md`, `docs/REPORT.md`, `docs/review/`) are history of the old build.
- The Shop app folder is `../asyyl-shop` (the platform PROGRESS still says asyyl-business).

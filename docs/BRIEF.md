# asyyl.com: new brief (16 Dec 2026)

This replaces the old brief. The old site sold two products (SMS, BMS) with a monochrome
"keynote slide" look. That direction is finished. `docs/CODEX-TASKS.md`, `docs/REPORT.md` and
`docs/review/` describe the old build: history only, do not follow them.

## 1. The goal in one line
Turn asyyl.com into the home of **Asyyl Cloud**: a calm, professional technology platform
with Apple-level design. Today the site is outdated, noisy and does not look professional.

## 2. Who we are now
| Name | What it is |
|---|---|
| Asyyl Technologies | The company (asyyl.com) |
| Asyyl Cloud | The technology behind every product: works offline, syncs a copy to our cloud when there is internet, backups, accounts, licence, updates |
| Asyyl Energy | Depots, filling stations, CNG |
| Asyyl Shop | Buy-and-sell businesses: sales, stock, money, customers, suppliers (was "Asyyl BMS") |
| Asyyl Restaurant | Restaurants (was "Asyyl RMS") |
| Asyyl School | Schools (was "Asyyl SMS") |
| Asyyl Cooperative | Cooperatives (later) |

Naming rule: "Asyyl" + the plain word the customer uses for their place. Never initials (SMS, BMS, RMS).
The full platform plan is in `../asyyl-platform/PROGRESS.md`. Read it before planning.

## 3. Facts the site must respect
- Every app is a Windows desktop app. It works fully offline. The computer is the truth; the cloud is a copy.
- No web version of the apps. A phone app may come later (summaries only). Do not promise it.
- Asyyl staff install the software at the customer's place. Setup needs internet once.
- Apps will also be listed on the Microsoft Store.
- Price is yearly, per business, with automatic updates.
- For now the site is **front end only**: no sign-in, no customer dashboard, no payments.
  Leave room in the design so these can come later on asyyl.com.

## 4. What the founder wants
- Design like Apple: big clear type, few words, lots of space, real product screenshots, calm motion.
- It must feel like a serious technology company that builds great solutions for
  businesses, schools, companies and the energy sector.
- Remove noise. Every section earns its place. One clear message per page.
- Each product gets its own page, built from one shared template, so a new product is easy to add.
- One page that explains Asyyl Cloud simply: offline first, sync, backup, updates, one family of apps.

## 5. Keep from the current site (check, then decide)
- Next.js static export on Cloudflare Pages. No server code.
- All words live in `content/*.ts`. Components hold no words.
- Design tokens only in `app/globals.css`. Fonts: Asyyl Sans (see `../asyyl-fonts`).
- WhatsApp as the main contact action (number in `content/site.ts`).
- Fast on a Nigerian phone on 4G.

## 6. Not now
- Professional certifications and training for installers. An idea for later. Do not design it.
- Sign-in, accounts, buying online.

## 7. Questions to settle with the founder before building
1. Which products are ready to sell today, and which say "coming soon"?
2. Colour: stay black and white, or add one accent colour shared with the apps?
3. Pages: Home, Asyyl Cloud, one page per product, Pricing?, About?, Contact. Which ones?
4. Show prices on the site, or "talk to us"?
5. Which screenshots exist for each product, and who takes the missing ones?
6. Do the old `/sms` and `/bms` links need to send people to the new product pages?

## 8. How to work
- Read this file, then `../asyyl-platform/PROGRESS.md`, then `content/` and `app/globals.css`. Nothing else at first.
- Plan mode first. Show the whole site map and the look before any code. Ask section 7 first.
- One recommendation per decision, not a menu. Plain, short English.
- After the plan is approved: build step by step, commit and push to main after each working step.
- Keep `PROGRESS.md` (root) short and current.

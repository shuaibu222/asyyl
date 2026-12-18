// Product pages, rendered from this data. No new page file for a new product.
// A product with its own website (kind "linked") gets the short page (components/product/LinkedProductPage):
// name, one sentence, a few rows and a big button to its website. Energy has one today.
// Shop, Restaurant and School keep the full page (components/product/ProductPage) until their websites exist.
// A new product = one new entry here + its accent in app/globals.css.
// Facts come from each app's own PROGRESS.md. Do not invent numbers or features.

import { whatsappLink } from "@/content/site";

export type Shot = { base: string; alt: string; width: number; height: number };

/** A screenshot in public/screens/<path>, made by scripts/prepare-images.mjs from a 2880x1800 original. */
const screen = (path: string, alt: string): Shot => ({ base: `/screens/${path}`, alt, width: 2880, height: 1800 });

export type ProductId = "energy" | "shop" | "restaurant" | "school";

type ProductBase = {
  id: ProductId;
  name: string;
  /** ready = on sale. soon = shown, not yet on sale (no screenshots, no questions). */
  status: "ready" | "soon";
  /** One line for tiles and the page eyebrow: who it is for. */
  for: string;
};

/** A product with its own website. Its page here is short and sends people there. */
export type LinkedProduct = ProductBase & {
  kind: "linked";
  website: {
    url: string;
    /** The button. */
    label: string;
    /** One sentence under the name. */
    lead: string;
    rows: { title: string; body: string }[];
  };
};

/** A product with no website yet. Its full page lives here. */
export type FullProduct = ProductBase & {
  kind: "full";
  hero: { headline: string; lead: string; shot?: Shot };
  moments: { title: string; body: string; shot?: Shot }[];
  modules: { title: string; items: string[] }[];
  faq: { q: string; a: string }[];
  cta: { headline: string; body: string; label: string; whatsapp: string };
};

export type Product = LinkedProduct | FullProduct;

/** Words the product template needs that are the same for every product. */
export const productPage = {
  soon: "Coming soon",
  modules: { ready: "What is inside", soon: "What it will do" },
  faq: "Questions",
  screenComing: "Screenshot coming",
  backup: {
    eyebrow: "Your data",
    headline: "On your computer. Copied to your USB.",
    items: [
      { title: "No internet needed", body: "Everything runs on one Windows computer at your place." },
      { title: "A backup every day", body: "The app makes a backup file on the computer every day." },
      { title: "Copied to your USB", body: "When you shut down, the backup is copied to your USB drive." },
      { title: "The USB is your job", body: "Keep it safe and away from the computer. If it is lost, we cannot bring it back." },
    ],
  },
} as const;

const backupAnswer =
  "Every day it makes a backup on the computer, and copies it to your USB drive when you shut down. Keep the USB drive safe. If it is lost, we cannot bring the backup back.";

export const products: Record<ProductId, Product> = {
  energy: {
    id: "energy",
    kind: "linked",
    name: "Asyyl Energy",
    status: "ready",
    for: "Depots, filling stations, CNG and LPG.",
    website: {
      url: "https://energy.asyyl.com",
      label: "Go to energy.asyyl.com",
      lead: "One online system for your depot, filling stations, CNG and LPG.",
      rows: [
        { title: "Depot", body: "Tanks, loading, trucks and every trip." },
        { title: "Filling station", body: "Petrol (PMS) and diesel (AGO): pumps, shifts and cash." },
        { title: "CNG", body: "Dispensers, trailers, sales by SCM and car conversions." },
        { title: "LPG", body: "Cooking gas by the kilo: tanks, deliveries and cash." },
      ],
    },
  },

  shop: {
    id: "shop",
    kind: "full",
    name: "Asyyl Shop",
    status: "ready",
    for: "Shops, supermarkets and wholesalers.",
    hero: {
      headline: "Know where your shop makes money.",
      lead: "Sales, stock, debts and money in one app. Plain words. No accounting terms.",
      shot: screen("shop/dashboard", "Sales today, profit, customer debts, and this week against last"),
    },
    moments: [
      {
        title: "Sell in seconds.",
        body: "Walk-in or customer. Cash, POS or bank. Pay now or pay later.",
        shot: screen("shop/sale", "New sale: products on the left, the current sale and payment on the right"),
      },
      {
        title: "Stock cannot quietly disappear.",
        body: "Every stock change needs a reason. A count that does not match asks why, product by product.",
        shot: screen("shop/stock", "Stock list: what the shop has, selling price, cost and profit per product"),
      },
      {
        title: "Every debt in one place.",
        body: "What customers owe you, and what you owe suppliers. Print a statement in one click.",
        shot: screen("shop/customer-debt", "A customer page: debt now, credit left and the full statement"),
      },
      {
        title: "Is this week better than last week?",
        body: "Your strongest and weakest products, and what the business is worth since day one.",
        shot: screen("shop/reports", "Profit after costs, money in and out, what is doing better or weaker"),
      },
    ],
    modules: [
      { title: "Selling", items: ["Cash, POS and bank", "Retail and wholesale prices", "80 mm receipts", "Undo only with a reason"] },
      { title: "Stock", items: ["Cartons and pieces", "Purchases and suppliers", "Counts and losses with reasons", "Price changes show the profit"] },
      { title: "Money", items: ["Customer debts", "Debts to suppliers", "Expenses", "A daily check"] },
      { title: "Owner", items: ["This week against last week", "The business since day one", "Months that lock by themselves", "Alerts for what needs you"] },
    ],
    faq: [
      { q: "Does it need internet?", a: "No. It works fully offline on one Windows computer. It goes online only to get updates from Microsoft Store." },
      { q: "We sell in cartons and in pieces.", a: "Each product can have a small unit and a big unit, with its own price." },
      { q: "Can my staff hide a loss?", a: "Every stock change, price change and undo asks for a reason, and the owner sees it." },
      { q: "What if the computer dies?", a: backupAnswer },
    ],
    cta: {
      headline: "See it on your own shop.",
      body: "We come to you and show it working. Then you decide.",
      label: "Talk to us on WhatsApp",
      whatsapp: whatsappLink("Hello Asyyl, I want to see Asyyl Shop for my business."),
    },
  },

  restaurant: {
    id: "restaurant",
    kind: "full",
    name: "Asyyl Restaurant",
    status: "ready",
    for: "Restaurants, canteens and fast food.",
    hero: {
      headline: "From the order to the kitchen to the bill.",
      lead: "Orders, tables, kitchen and stock in one app. Fast at the counter. Clear in the kitchen.",
      shot: screen("restaurant/dashboard", "Sales today, sales by hour, best sellers and tables"),
    },
    moments: [
      {
        title: "Take an order in seconds.",
        body: "Dine-in, takeaway or delivery. Extras on every plate.",
        shot: screen("restaurant/order", "Taking an order: menu on the left, the table's order and total on the right"),
      },
      {
        title: "The kitchen sees every order.",
        body: "Each order has its place on the kitchen board. A late order shows in red.",
        shot: screen("restaurant/kitchen", "Kitchen board: new, preparing and ready orders per table"),
      },
      {
        title: "Every table knows its bill.",
        body: "Dine-in pays after eating. One table can pay as separate bills.",
        shot: screen("restaurant/tables", "Tables: who is seated, open bills and what each table owes"),
      },
      {
        title: "Stock follows every plate.",
        body: "Each sale takes its ingredients from stock. A cancelled order puts them back.",
        shot: screen("restaurant/reports", "Sales, food cost, profit and how customers pay"),
      },
    ],
    modules: [
      { title: "Orders", items: ["Dine-in, takeaway, delivery", "Extras on every plate", "Cash, POS, transfer or split", "80 mm receipts"] },
      { title: "Kitchen and tables", items: ["Kitchen board", "Tables and bills", "Turn pages on or off"] },
      { title: "Stock and money", items: ["Recipes and stock", "Expenses", "Profit on food", "Profit after expenses"] },
      { title: "Control", items: ["Staff PINs and roles", "Only chosen staff see profit", "Locks itself when left", "Daily backup to USB"] },
    ],
    faq: [
      { q: "Does it need internet?", a: "No. It works fully offline on one Windows computer. It goes online only to get updates from Microsoft Store." },
      { q: "We have no kitchen screen.", a: "Turn the kitchen board off. Orders are then done the moment they are paid." },
      { q: "Can cashiers see our profit?", a: "No. Only the people you choose can see costs and profit." },
      { q: "What if the computer dies?", a: backupAnswer },
    ],
    cta: {
      headline: "See it in your own restaurant.",
      body: "We come to you and show it working. Then you decide.",
      label: "Talk to us on WhatsApp",
      whatsapp: whatsappLink("Hello Asyyl, I want to see Asyyl Restaurant for my business."),
    },
  },

  school: {
    id: "school",
    kind: "full",
    name: "Asyyl School",
    status: "soon",
    for: "Nursery, primary and secondary schools.",
    hero: {
      headline: "The whole school office. One app.",
      lead: "Students, fees, results and report sheets. The new Asyyl School is being built now. It will work without internet.",
    },
    moments: [],
    modules: [
      { title: "Students", items: ["Students, parents and classes", "Sessions and terms", "Promotion to the next class"] },
      { title: "Fees", items: ["Fees for each class", "Receipts", "Who has paid, who owes"] },
      { title: "Results", items: ["Scores and grades", "Report sheets on A4"] },
      { title: "Staff", items: ["Staff records", "Salaries"] },
    ],
    faq: [],
    cta: {
      headline: "Be the first to know.",
      body: "Leave us a message. We will tell you when Asyyl School is ready.",
      label: "Tell me when it is ready",
      whatsapp: whatsappLink("Hello Asyyl, please tell me when Asyyl School is ready."),
    },
  },
};

/** Products in the order the site shows them. */
export const productList: Product[] = [products.energy, products.shop, products.restaurant, products.school];

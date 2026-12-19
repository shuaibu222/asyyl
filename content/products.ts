// Product pages, rendered from this data. No new page file for a new product.
// A product with its own website (kind "linked") gets the short page (components/product/LinkedProductPage):
// name, one sentence, a few rows and a big button to its website.
// Products without a website use the full page (components/product/ProductPage).
// A new product = one new entry here + its accent in app/globals.css.
// Facts come from each app's own PROGRESS.md. Do not invent numbers or features.

export type Shot = { base: string; alt: string; width: number; height: number };

export type ProductId = "energy" | "shop" | "restaurant" | "school";

type ProductBase = {
  id: ProductId;
  name: string;
  /** ready = on sale. soon = shown, not yet on sale. */
  status: "ready" | "soon";
  /** One line for tiles: who it is for. */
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
  modules: { ready: "What is inside", soon: "What is coming" },
  faq: "Questions",
  screenComing: "Screenshot coming",
  backup: {
    headline: "Your data",
    lead: "On your computer. Copied to your USB.",
    items: [
      { title: "No internet needed", body: "Everything runs on one Windows computer at your place." },
      { title: "A backup every day", body: "The app makes a backup file on the computer every day." },
      { title: "Copied to your USB", body: "When you shut down, the backup is copied to your USB drive." },
      { title: "The USB is your job", body: "Keep it safe and away from the computer. If it is lost, we cannot bring it back." },
    ],
  },
} as const;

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
    kind: "linked",
    name: "Asyyl Shop",
    status: "ready",
    for: "Shops, supermarkets and wholesalers.",
    website: {
      url: "https://shop.asyyl.com",
      label: "Go to shop.asyyl.com",
      lead: "Sales, stock, debts and profit in one offline Windows app.",
      rows: [
        { title: "Selling", body: "Cash, POS and bank payments, retail and wholesale, and sales on credit." },
        { title: "Stock", body: "Cartons and pieces, purchases, counts and losses." },
        { title: "Money", body: "Customer debts, supplier debts, expenses and statements." },
        { title: "Reports", body: "Profit after expenses, how products perform and the business since day one." },
      ],
    },
  },

  restaurant: {
    id: "restaurant",
    kind: "linked",
    name: "Asyyl Restaurant",
    status: "ready",
    for: "Restaurants, canteens and fast food.",
    website: {
      url: "https://restaurant.asyyl.com",
      label: "Go to restaurant.asyyl.com",
      lead: "Orders, kitchen, tables, stock and profit in one offline Windows app.",
      rows: [
        { title: "Orders", body: "Dine-in, takeaway and delivery, with extras on each plate." },
        { title: "Kitchen", body: "New, preparing and ready orders on one board." },
        { title: "Tables and bills", body: "See open tables and take separate payments for each bill." },
        { title: "Stock and profit", body: "Recipes, ingredients, food cost, expenses and profit." },
      ],
    },
  },

  school: {
    id: "school",
    kind: "linked",
    name: "Asyyl School",
    status: "soon",
    for: "Academics, Finance and HR for nursery, primary and secondary schools.",
    website: {
      url: "https://school.asyyl.com",
      label: "Go to school.asyyl.com",
      lead: "Academics, Finance and HR in one offline Windows app for nursery, primary and secondary schools.",
      rows: [
        { title: "Academics", body: "Students, classes, sessions, results and report sheets." },
        { title: "Finance", body: "School fees, receipts, income, expenses and statements." },
        { title: "HR", body: "Staff records, career, promotions and leave." },
      ],
    },
  },
};

/** Products in the order the site shows them. */
export const productList: Product[] = [products.energy, products.shop, products.restaurant, products.school];

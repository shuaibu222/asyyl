// Asyyl Cloud copy. The page tells one thing: your computer is the truth, the cloud keeps a copy.
// Facts follow ../asyyl-platform/PROGRESS.md. Do not promise a web or phone version.

export const cloud = {
  meta: {
    title: "Asyyl Cloud",
    description: "Asyyl apps work fully offline on your computer. When there is internet, Asyyl Cloud keeps a safe copy, backups and updates.",
  },
  hero: {
    eyebrow: "Asyyl Cloud",
    headline: "Your computer is the truth. The cloud keeps a copy.",
    lead: "Every Asyyl app works with no internet. When the internet comes, it sends a safe copy to Asyyl Cloud.",
  },
  /** The simple drawing under the hero: three places your data lives. */
  flow: [
    { title: "Your computer", body: "Where you work. Always." },
    { title: "Asyyl Cloud", body: "A copy, when there is internet." },
    { title: "Your USB drive", body: "A second copy, in your hands." },
  ],
  how: {
    eyebrow: "How it works",
    headline: "You work. It takes care of the rest.",
    items: [
      { title: "No internet needed", body: "Sales, records and reports never wait for the network." },
      { title: "Syncs by itself", body: "When the internet comes back, new records go to Asyyl Cloud. You do nothing." },
      { title: "Two backups", body: "One copy in Asyyl Cloud. One on your USB drive when you shut down." },
      { title: "Updates itself", body: "New versions download when online and install the next time you open the app." },
    ],
  },
  yours: {
    eyebrow: "Your data stays yours",
    headline: "Private by design.",
    items: [
      { title: "Your own file", body: "Each business has its own separate database. No one else can see it." },
      { title: "We look. We never change.", body: "When you ask for help, our support can read the copy. They cannot change it." },
      { title: "Every visit is shown", body: "Each time support opens your copy, it is logged and shown to you." },
    ],
  },
  family: {
    eyebrow: "One family",
    headline: "One look. One account. Every app.",
    lead: "Learn one Asyyl app and you know them all. Sign in with your phone number and password.",
  },
  ask: {
    eyebrow: "The one thing we ask",
    headline: "Go online once a week.",
    lead: "That keeps your copy fresh. After 30 days without internet, the app reminds you.",
  },
  closing: {
    headline: "Ready when you are.",
    body: "Tell us about your business. We will show you the right app.",
  },
  /** Short version shown on every product page. */
  strip: {
    eyebrow: "Built on Asyyl Cloud",
    headline: "Works offline. Safe online.",
    items: [
      { title: "No internet needed", body: "Everything runs on your own computer." },
      { title: "Syncs by itself", body: "A copy goes to Asyyl Cloud when there is internet." },
      { title: "Two backups", body: "One in Asyyl Cloud. One on your USB drive." },
      { title: "Updates itself", body: "New versions arrive and install the next time you open it." },
    ],
    link: { label: "How Asyyl Cloud works", href: "/cloud/" },
  },
} as const;

// Asyyl Cloud copy. `strip` is the short version shown on every product page.

export const cloud = {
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

// Home page copy, section by section, in render order.
// One message: one cloud, a family of apps that never stop.

export const home = {
  hero: {
    eyebrow: "Asyyl Technologies",
    headline: "One cloud. A family of apps that never stop.",
    lead: "Works offline on your computer. Safe in Asyyl Cloud.",
    secondary: { label: "How it works", href: "/cloud/" },
  },
  family: {
    eyebrow: "The apps",
    headline: "Made for the place you run.",
  },
  cloud: {
    eyebrow: "Asyyl Cloud",
    headline: "Offline. Synced. Backed up.",
    items: [
      { title: "Offline", body: "Your work never waits for the internet." },
      { title: "Synced", body: "A copy goes to Asyyl Cloud when the internet comes." },
      { title: "Backed up", body: "Twice: in Asyyl Cloud and on your USB drive." },
    ],
    link: { label: "How Asyyl Cloud works", href: "/cloud/" },
  },
  getting: {
    eyebrow: "How you get it",
    headline: "We bring it to you.",
    steps: [
      { title: "We install it", body: "At your place, on your computer." },
      { title: "We train your staff", body: "Until they use it with confidence." },
      { title: "It keeps itself updated", body: "New versions arrive by themselves." },
    ],
  },
  closing: {
    headline: "Let us see your business.",
    body: "One message on WhatsApp. We usually reply the same day.",
  },
} as const;

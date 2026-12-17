// Home page copy, section by section, in render order.
// One message (decided 17 Dec 2026): software for businesses, ready-made or built for you.

export const home = {
  hero: {
    eyebrow: "Asyyl Technologies",
    headline: "Software for businesses. Ready-made, or built for you.",
    lead: "Apps for filling stations, shops, restaurants and schools. Or an online system made for your company.",
  },
  doors: [
    {
      title: "Ready-made apps",
      note: "Work without internet",
      body: "Installed on your Windows computer by our team.",
      label: "See the apps",
      href: "#apps",
    },
    {
      title: "Custom systems",
      note: "Online, built for your company",
      body: "Built on your own server. You get the code.",
      label: "How it works",
      href: "/custom/",
    },
  ],
  family: {
    id: "apps",
    eyebrow: "The apps",
    headline: "Made for the place you run.",
  },
  work: {
    eyebrow: "How we work",
    headline: "We come to you.",
    steps: [
      { title: "We visit", body: "We see how your business runs before we set anything up." },
      { title: "We install", body: "At your place, on your computer, with your first data." },
      { title: "We train", body: "Your staff, until they use it with confidence." },
      { title: "We support", body: "One WhatsApp message away. Updates come from Microsoft Store." },
    ],
    backup: "Your daily backup goes on your USB drive. Keeping it safe is your job.",
  },
  closing: {
    headline: "Let us see your business.",
    body: "One message on WhatsApp. We usually reply the same day.",
  },
} as const;

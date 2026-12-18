// Home page copy, section by section, in render order.
// One message (decided 17 Dec 2026): software for businesses, ready-made or built for you.
// Titles are 1 to 3 words (design of energy.asyyl.com, 18 Dec 2026).

export const home = {
  hero: {
    headline: "Business software",
    lead: "Ready-made apps for depots, filling stations, shops, restaurants and schools. Or a system built for your company.",
  },
  doors: [
    {
      title: "Ready-made apps",
      note: "Set up by our team",
      body: "Energy runs online. Shop and Restaurant work without internet, on your Windows computer.",
      href: "#apps",
    },
    {
      title: "Custom systems",
      note: "Online, built for your company",
      body: "Built on your own server. You get the code.",
      href: "/custom/",
    },
  ],
  family: {
    id: "apps",
    headline: "The apps",
    lead: "Made for the place you run.",
  },
  work: {
    headline: "How we work",
    lead: "We come to you.",
    steps: [
      { title: "We visit", body: "We see how your business runs before we set anything up." },
      { title: "We set up", body: "At your place, with your first data." },
      { title: "We train", body: "Your staff, until they use it with confidence." },
      { title: "We support", body: "One WhatsApp message away." },
    ],
    backup: "Shop and Restaurant copy a backup to your USB drive every day. Keeping it safe is your job.",
  },
  closing: {
    headline: "Talk to us",
    body: "One message on WhatsApp. We usually reply the same day.",
  },
} as const;

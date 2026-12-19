// Single source of truth for brand, contact and global copy.
// Every page reads from here. Components hold no words.

const whatsappNumber = "2348144045309";

/** A wa.me link with a ready message, so the customer only presses send. */
export function whatsappLink(message: string) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const site = {
  name: "Asyyl",
  legalName: "Asyyl Technologies",
  tagline: "Software for businesses. Ready-made, or built for you.",
  description:
    "Asyyl Technologies makes Asyyl Energy, an online system for depots, filling stations, CNG and LPG. Also Windows apps for shops and restaurants that work without internet, and systems built for one company.",
  url: "https://asyyl.com",
  locale: "en-NG",
  city: "Kano",
  country: "Nigeria",
  founder: {
    name: "Shuaibu Abdulkadir",
    role: "Founder",
    photo: "/people/shuaibu.jpg",
    github: "https://github.com/shuaibu222",
  },
  contact: {
    whatsappDisplay: "0814 404 5309",
    whatsappUrl: whatsappLink("Hello Asyyl, I saw asyyl.com and I want to talk about "),
    productWhatsapp: {
      energy: whatsappLink("Hello Asyyl, I would like to learn more about Asyyl Energy for my business."),
      shop: whatsappLink("Hello Asyyl, I would like to see Asyyl Shop and get a quote for my business."),
      restaurant: whatsappLink("Hello Asyyl, I would like to see Asyyl Restaurant and get a quote for my business."),
      school: whatsappLink("Hello Asyyl, please tell me when Asyyl School is ready."),
    },
    phone: "+2348144045309",
    phoneDisplay: "0814 404 5309",
    email: "hello@asyyl.com",
  },
  navMenu: { open: "Open menu", close: "Close menu", label: "Main" },
  nav: [
    { label: "Energy", href: "/energy/" },
    { label: "Shop", href: "/shop/" },
    { label: "Restaurant", href: "/restaurant/" },
    { label: "School", href: "/school/" },
    { label: "Custom", href: "/custom/" },
    { label: "About", href: "/about/" },
  ],
  cta: {
    primary: { label: "Talk to us on WhatsApp", short: "WhatsApp", href: "whatsapp" as const },
  },
  notFound: {
    headline: "Not found",
    body: "It may have moved. Start again from the home page.",
    home: "Go to the home page",
  },
  footer: {
    groups: [
      {
        title: "Products",
        links: [
          { label: "Asyyl Energy", href: "/energy/" },
          { label: "Asyyl Shop", href: "/shop/" },
          { label: "Asyyl Restaurant", href: "/restaurant/" },
          { label: "Asyyl School", href: "/school/" },
          { label: "Custom systems", href: "/custom/" },
        ],
      },
      {
        title: "Company",
        links: [
          { label: "About", href: "/about/" },
          { label: "Contact", href: "/contact/" },
          { label: "Privacy", href: "/privacy/" },
        ],
      },
    ],
    line: "Ready-made apps for your business. Systems built for you.",
    copyright: `© ${new Date().getFullYear()} Asyyl Technologies. Kano, Nigeria.`,
  },
} as const;

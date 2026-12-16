// About page copy.

export const about = {
  meta: {
    title: "About",
    description: "Asyyl Technologies is a software company in Kano, Nigeria. We build Windows apps that work offline and keep a safe copy in Asyyl Cloud.",
  },
  hero: {
    eyebrow: "About Asyyl",
    headline: "We build software that keeps working.",
    lead: "Asyyl Technologies is a software company in Kano, Nigeria. We make apps for filling stations, shops, restaurants and schools.",
  },
  beliefs: {
    eyebrow: "What we believe",
    headline: "Three rules behind every app.",
    items: [
      { title: "The internet is not always there.", body: "So our apps never wait for it." },
      { title: "Your data is yours.", body: "It lives on your computer. The cloud only keeps a copy." },
      { title: "Simple beats clever.", body: "Plain words, one look, nothing extra." },
    ],
  },
  founder: {
    eyebrow: "Who is behind it",
    quote: "We build every app close to the people who use it, and we install each one ourselves.",
    photoAlt: "Shuaibu Abdulkadir, founder of Asyyl Technologies",
  },
  closing: {
    headline: "We come to you.",
    body: "We install the app at your place, train your staff and stay one WhatsApp message away.",
  },
} as const;

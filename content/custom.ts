// Custom systems copy (decided 17 Dec 2026).
// An online system built for one company, on its own server. The company gets the source code.
// Build fee, then yearly support. No prices on the site. Do not name clients without their permission.

export const custom = {
  meta: {
    title: "Custom systems",
    description: "Asyyl Technologies builds online systems for one company, on its own server. You get the source code. A build fee, then yearly support.",
  },
  hero: {
    eyebrow: "Custom systems",
    headline: "Online systems, built for your company.",
    lead: "When a ready-made app is not enough, we build the system you need. It runs on your server, and the code is yours.",
  },
  build: {
    eyebrow: "What we build",
    headline: "Made for how you work.",
    items: [
      { title: "Many branches, one system", body: "Every branch works in one place. Head office sees all of them." },
      { title: "Portals for staff or customers", body: "People sign in from a browser or a phone, from anywhere." },
      { title: "Your own rules", body: "Your approvals, your reports, your way of doing things." },
    ],
  },
  how: {
    eyebrow: "How it works",
    headline: "Five steps. No surprises.",
    items: [
      { title: "Talk", body: "We meet, see how you work and listen to what you need." },
      { title: "Plan", body: "We write down what we will build, how long it takes and what it costs. You agree before we start." },
      { title: "Build", body: "We build it in parts and show you each part as it works." },
      { title: "Hand over the code", body: "We install it on your server and give you the full source code." },
      { title: "Yearly support", body: "We fix problems and keep it running, year after year." },
    ],
  },
  yours: {
    eyebrow: "Yours",
    headline: "You own all of it.",
    items: [
      { title: "Your server", body: "The system runs on a server your company owns or rents. Not ours." },
      { title: "Your code", body: "You get the full source code. Another team can work on it later." },
      { title: "Your data", body: "It stays on your server. We see it only when you ask us for help." },
    ],
  },
  pay: {
    eyebrow: "How you pay",
    headline: "A build fee. Then yearly support.",
    lead: "The build fee depends on what we build. We agree it with you in the plan, before we start.",
  },
  closing: {
    headline: "Tell us what you need.",
    body: "One message on WhatsApp. We usually reply the same day.",
  },
} as const;

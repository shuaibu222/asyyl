// "How buying works": the same block on every full product page (Shop, Restaurant, School). Energy sells on energy.asyyl.com.
// No prices on the site (decided 16 Dec 2026): we price after we see the place.
// No setup fee and no cloud (decided 17 Dec 2026): one licence, yearly or lifetime, priced by features.

export const buying = {
  eyebrow: "How buying works",
  headline: "One licence. Yearly or lifetime.",
  steps: [
    { title: "We install it", body: "Our team comes to your place, sets up the app on your computer and enters your first data." },
    { title: "We train your staff", body: "Until they use it with confidence. After that, we are one WhatsApp message away." },
    { title: "Yearly or lifetime", body: "You choose. The price depends on the features you need. Updates come from Microsoft Store when you are online." },
  ],
  note: "Every business is different, so we price after we see yours.",
} as const;

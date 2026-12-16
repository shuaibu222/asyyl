// "How buying works": the same block on every product page and on the Asyyl Cloud page.
// No prices on the site (decided 16 Dec 2026): we price after we see the place.

export const buying = {
  eyebrow: "How buying works",
  headline: "Once to start. Then once a year.",
  steps: [
    { title: "We install it", body: "Our team sets it up at your place, enters your first data and trains your staff." },
    { title: "Setup fee, once", body: "Paid one time, for the visit, the setup and the training." },
    { title: "Yearly licence", body: "Priced by your size. It includes Asyyl Cloud backup, updates and support." },
  ],
  /** Shown on a product page, after the steps: how that product is sized. */
  sizeLine: (unit: string) => `The yearly licence is priced ${unit}.`,
  note: "Every business is different, so we price after we see yours.",
} as const;

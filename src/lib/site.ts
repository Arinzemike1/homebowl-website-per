// Single place for links that change as HomeBowl rolls out.
// Leave a store URL empty to show that badge as "Coming soon".
export const site = {
  name: "HomeBowl",
  tagline: "Good food. Home made.",
  handle: "@gethomebowl",
  appStoreUrl: "",
  playStoreUrl: "",
  socials: [
    { label: "Instagram", href: "https://instagram.com/gethomebowl" },
    { label: "X", href: "https://x.com/gethomebowl" },
  ],
  nav: [
    { label: "How it works", href: "#how-it-works" },
    { label: "For chefs", href: "#for-chefs" },
    { label: "Bowl of the Week", href: "#bowl-of-the-week" },
    { label: "FAQ", href: "#faq" },
  ],
  // Named in every policy; Paystack checks these match the CAC record.
  company: {
    legalName: "HomeBowl Limited",
    rcNumber: "9632029",
    address: "4 Ogunbore Street, Ikeja, Lagos, Nigeria",
    email: "support@gethomebowl.com",
  },
  // Bump when any policy text changes.
  legalUpdated: "11 December 2026",
  legal: [
    { label: "Terms of Use", href: "/terms" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Refund Policy", href: "/refund-policy" },
    { label: "Shipping & Delivery", href: "/delivery-policy" },
  ],
} as const;

/**
 * Single source of truth for company details, navigation and contact routes.
 *
 * ⚠️ PLACEHOLDERS TO CONFIRM BEFORE LAUNCH - everything marked with TODO below is
 * a reasonable assumption, not a fact supplied by the company. Swap in the real
 * values and the whole site updates.
 */
export const site = {
  name: "Veridic",
  // TODO: registered entity name, e.g. "Veridic Technologies Private Limited".
  legalName: "Veridic",
  tagline: "Applied AI research, shipped as products.",

  founder: {
    name: "Kandarp Trivedi",
    title: "Founder & CEO",
  },
  description:
    "Veridic is an applied AI research lab in Ahmedabad working on computer vision, on-device inference and Indian-language speech. Its first product, Shikshak Sahayak, runs in Indian classrooms.",

  // TODO: confirm the production domain.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://veridic.in",

  location: {
    city: "Ahmedabad",
    region: "Gujarat",
    country: "India",
    // TODO: confirm. Kept deliberately coarse - no street address is published.
    label: "Ahmedabad, Gujarat, India",
  },

  contact: {
    // TODO: confirm the mailbox that should receive form submissions.
    email: "hello@veridic.in",
      // Veridic's own product URL. The product has its own site, demo console and privacy policy.
    // line if there is one.
    whatsapp: "917990680690",
    whatsappLabel: "+91 79906 80690",
    responseTime: "We reply within two working days.",
  },

  product: {
    name: "Shikshak Sahayak",
    status: "Alpha",
    // The live product site. Linked from the product pages and the footer.
    url: "https://shikshak-website.vercel.app",
  },
} as const;

export const nav = [
  { href: "/products", label: "Products" },
  { href: "/research", label: "Research" },
  { href: "/about", label: "About" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
] as const;

export const footerColumns = [
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/research", label: "Research" },
      { href: "/careers", label: "Careers" },
      { href: "/insights", label: "Lab notes" },
    ],
  },
  {
    title: "Products",
    links: [
      { href: "/products", label: "All products" },
      { href: "/products/shikshak-sahayak", label: "Shikshak Sahayak" },
    ],
  },
  {
    title: "Contact",
    links: [
      { href: "/contact", label: "Get in touch" },
      { href: "/contact#schools", label: "Pilot a product" },
      { href: "/careers#apply", label: "Apply to join" },
    ],
  },
] as const;

export const legalLinks = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
] as const;

/** Absolute URL helper for metadata. */
export function absoluteUrl(path = "/"): string {
  return new URL(path, site.url).toString();
}

/** Digits only, for wa.me links. */
export function whatsappHref(message?: string): string {
  const base = `https://wa.me/${site.contact.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function mailtoHref(subject?: string): string {
  const base = `mailto:${site.contact.email}`;
  return subject ? `${base}?subject=${encodeURIComponent(subject)}` : base;
}

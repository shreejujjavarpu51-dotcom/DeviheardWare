/**
 * Single source of truth for verified business information.
 * Only add details here once they are confirmed by the business —
 * never invent an address, hours, reviews or certifications.
 */

const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const siteConfig = {
  name: "Devi Hardware",
  legalName: "DEVI HARDWARE",
  shortDescription: "B2B Construction & Interior Materials Supplier",
  tagline: "Quality Materials. Trusted Brands. Reliable Partnerships.",
  description:
    "Devi Hardware is a Hyderabad-based B2B supplier of construction materials, pipes, electrical supplies, paints, putty and interior solutions for builders, interior firms, contractors and enamel paint units.",
  url: rawSiteUrl.replace(/\/$/, ""),
  phone: {
    display: "+91 94835 41617",
    e164: "+919483541617",
  },
  /** Digits only, country code first — used for wa.me links. */
  whatsappNumber: "919483541617",
  /** Inbox that receives website enquiries (form "Send by Email" button + automatic emails). */
  enquiryEmail: process.env.NEXT_PUBLIC_ENQUIRY_EMAIL || "shreejujjavarpu51@gmail.com",
  /** Public email for customer questions (override with NEXT_PUBLIC_CONTACT_EMAIL). */
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "shreejujjavarpu51@gmail.com",
  location: {
    city: "Hyderabad",
    region: "Telangana",
    country: "India",
    countryCode: "IN",
  },
  /** Exact street address is not confirmed yet — keep null until it is. */
  streetAddress: null as string | null,
  mapsEmbedUrl: process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL || "",
  /** Opens Google Maps on Hyderabad until the exact address is confirmed. */
  mapsSearchUrl: "https://www.google.com/maps/search/?api=1&query=Hyderabad%2C+Telangana",
} as const;

export type NavLink = { href: string; label: string };

export const navLinks: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/brands", label: "Brands" },
  { href: "/industries", label: "Industries" },
  { href: "/operations", label: "Operations" },
  { href: "/contact", label: "Contact" },
];

export const telHref = `tel:${siteConfig.phone.e164}`;

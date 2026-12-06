import type { Metadata } from "next";
import { siteConfig } from "./site";

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
};

export const baseKeywords = [
  // Brand name & location
  "Devi Hardware",
  "Devi Hardware Hyderabad",
  "hardware shop Hyderabad",
  "hardware store Hyderabad",

  // Core category — pipes
  "pipes supplier Hyderabad",
  "PVC pipes Hyderabad",
  "CPVC pipes Hyderabad",
  "plumbing pipes Hyderabad",

  // Core category — electricals
  "electrical material supplier Hyderabad",
  "wires and cables supplier Hyderabad",
  "MCB supplier Hyderabad",
  "switches and sockets Hyderabad",

  // Core category — paints & putty
  "paint supplier Hyderabad",
  "wall putty supplier Hyderabad",
  "Birla Opus paint dealer Hyderabad",

  // B2B & buyer intent
  "B2B hardware supplier Hyderabad",
  "building material supplier Hyderabad",
  "construction material supplier Hyderabad",
  "bulk hardware supplier Hyderabad",
  "wholesale building materials Hyderabad",

  // Customer types
  "hardware supplier for builders Hyderabad",
  "hardware supplier for contractors Hyderabad",
  "hardware supplier for interior designers Hyderabad",

  // Location variations
  "hardware supplier Telangana",
  "construction materials Hyderabad",
];

/** Builds consistent per-page metadata: title, description, canonical, Open Graph, Twitter. */
export function pageMetadata({ title, description, path, keywords = [], image }: PageMetaInput): Metadata {
  const ogImage = image ?? "/og-image.jpg";
  return {
    title,
    description,
    keywords: [...keywords, ...baseKeywords],
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: path,
      siteName: siteConfig.name,
      title: `${title} | ${siteConfig.name}`,
      description,
      images: [{ url: ogImage, width: 1200, height: 630, alt: `${siteConfig.name} — ${siteConfig.shortDescription}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteConfig.name}`,
      description,
      images: [ogImage],
    },
  };
}

/**
 * LocalBusiness structured data using ONLY verified information:
 * name, phone, city/region/country. No street address, hours or ratings
 * are included until the business confirms them.
 */
export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "HardwareStore",
    "@id": `${siteConfig.url}/#business`,
    name: siteConfig.legalName,
    alternateName: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    logo: `${siteConfig.url}/images/logo.png`,
    image: `${siteConfig.url}/og-image.jpg`,
    telephone: siteConfig.phone.e164,
    ...(siteConfig.email ? { email: siteConfig.email } : {}),
    address: {
      "@type": "PostalAddress",
      ...(siteConfig.streetAddress ? { streetAddress: siteConfig.streetAddress } : {}),
      addressLocality: siteConfig.location.city,
      addressRegion: siteConfig.location.region,
      addressCountry: siteConfig.location.countryCode,
    },
    areaServed: { "@type": "City", name: siteConfig.location.city },
    knowsAbout: ["Pipes", "Electrical products", "Switches", "MCBs", "Wires and Cables", "Paints", "Wall Putty", "Construction Materials"],
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteConfig.url}${item.path}`,
    })),
  };
}

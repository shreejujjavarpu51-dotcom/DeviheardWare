import { categoryCardImages, productImages, type SiteImage } from "./images";

/**
 * Product catalogue.
 * Deliberately contains NO prices, stock levels or technical specifications —
 * those are confirmed per enquiry. Add verified details here when available.
 */

export type ProductCategory =
  | "pipes"
  | "electrical"
  | "paints"
  | "putty"
  | "hardware";

export const productCategories: { id: ProductCategory; label: string }[] = [
  { id: "pipes", label: "Pipes" },
  { id: "electrical", label: "Electrical" },
  { id: "paints", label: "Paints" },
  { id: "putty", label: "Putty" },
  { id: "hardware", label: "Other Hardware" },
];

export function categoryLabel(id: ProductCategory): string {
  return productCategories.find((c) => c.id === id)?.label ?? id;
}

export function isProductCategory(value: string | null | undefined): value is ProductCategory {
  return !!value && productCategories.some((c) => c.id === value);
}

export type Product = {
  slug: string;
  name: string;
  /** Name used in the pre-filled WhatsApp enquiry. */
  enquiryName: string;
  category: ProductCategory;
  brand: string;
  description: string;
  details: string;
  useCases: string[];
  /** Real photograph shown on the site. */
  image: SiteImage;
  /** Local product image used if the photo cannot load. */
  fallback: string;
};

export const products: Product[] = [
  {
    slug: "vahini-pipes",
    name: "Vahini Pipes",
    enquiryName: "Vahini Pipes",
    category: "pipes",
    brand: "Vahini",
    description: "Pipes from Vahini for plumbing and water-line work on residential and commercial projects.",
    details:
      "We supply Vahini pipes sourced through authorised dealer channels, so your site receives genuine material. Share the sizes, quantities and delivery location for your project and our team will confirm availability and pricing.",
    useCases: ["Residential plumbing", "Commercial buildings", "Renovation and repair work"],
    image: productImages.vahiniPipes,
    fallback: productImages.vahiniPipes.src,
  },
  {
    slug: "supreme-pipes",
    name: "Supreme Pipes",
    enquiryName: "Supreme Pipes",
    category: "pipes",
    brand: "Supreme",
    description: "Supreme pipes for plumbing and water-supply work on residential and commercial projects.",
    details:
      "We supply Supreme pipes for builders, plumbing contractors and project teams. Share the sizes, quantities and delivery location for your project and we will confirm availability and pricing.",
    useCases: ["Residential plumbing", "Commercial buildings", "Contractor bulk orders"],
    image: productImages.supremePipes,
    fallback: productImages.supremePipes.src,
  },
  {
    slug: "astral-pipes",
    name: "Astral Pipes",
    enquiryName: "Astral Pipes",
    category: "pipes",
    brand: "Astral",
    description: "Astral pipes for plumbing and water-line requirements in homes, offices and commercial buildings.",
    details:
      "Astral pipes are part of our plumbing supply range. Tell us the sizes and quantities you need and your delivery location, and we will confirm availability and pricing.",
    useCases: ["Residential plumbing", "Interior and renovation work", "Builder projects"],
    image: productImages.astralPipesPhoto,
    fallback: productImages.astralPipes.src,
  },
  {
    slug: "sudhakar-pipes",
    name: "Sudhakar Pipes",
    enquiryName: "Sudhakar Pipes",
    category: "pipes",
    brand: "Sudhakar",
    description: "Sudhakar pipes for building plumbing, drainage and water-supply requirements.",
    details:
      "Sudhakar pipes are part of our regular supply range for builders and contractors. Tell us the sizes and quantities you need, and we will confirm availability, pricing and dispatch timelines.",
    useCases: ["Builder projects", "Drainage and water supply", "Contractor bulk orders"],
    image: productImages.sudhakarPipesPhoto,
    fallback: productImages.sudhakarPipes.src,
  },
  {
    slug: "havells-electricals",
    name: "Havells",
    enquiryName: "Havells electrical products",
    category: "electrical",
    brand: "Havells",
    description: "Havells electrical products for residential, commercial and interior projects.",
    details:
      "We supply electrical products from Havells for builders, interior firms and electrical contractors. Share your requirement list — switches, MCBs, wires or accessories, with quantities — and we will confirm availability and pricing.",
    useCases: ["New construction", "Interior fit-outs", "Electrical contractor orders"],
    image: productImages.havellsElectricals,
    fallback: productImages.mcbs.src,
  },
  {
    slug: "polycab-electricals",
    name: "Polycab",
    enquiryName: "Polycab electrical products",
    category: "electrical",
    brand: "Polycab",
    description: "Polycab wires, cables and electrical products for building projects.",
    details:
      "We supply Polycab products for residential and commercial electrical work. Tell us the items, sizes and quantities you need and your delivery location, and we will confirm availability and pricing.",
    useCases: ["House wiring", "Commercial projects", "Bulk project orders"],
    image: productImages.polycabElectricals,
    fallback: productImages.cables.src,
  },
  {
    slug: "birla-orient-electricals",
    name: "Birla Orient",
    enquiryName: "Birla Orient electrical products",
    category: "electrical",
    brand: "Birla Orient",
    description: "Birla Orient electrical products for homes, offices and interior fit-outs.",
    details:
      "We supply Birla Orient electrical products for new construction and interior projects. Send us your requirement list with models and quantities, and we will confirm availability and pricing.",
    useCases: ["Interior fit-outs", "Residential projects", "Office spaces"],
    image: productImages.birlaOrientElectricals,
    fallback: productImages.orientSwitches.src,
  },
  {
    slug: "birla-opus-paints",
    name: "Birla Opus Paints",
    enquiryName: "Birla Opus Paints",
    category: "paints",
    brand: "Birla Opus",
    description: "Paints from Birla Opus for interior and exterior finishing work.",
    details:
      "We supply Birla Opus paints for builders, interior firms and painting contractors. Share the product range, shades and quantities you are planning for and we will confirm availability and pricing.",
    useCases: ["Interior firms", "Builder projects", "Painting contractors"],
    image: productImages.birlaOpusPaintsPhoto,
    fallback: productImages.paintRange.src,
  },
  {
    slug: "interior-paints",
    name: "Interior Paints",
    enquiryName: "Interior Paints",
    category: "paints",
    brand: "Birla Opus range",
    description: "Interior wall paints for homes, offices and commercial interiors.",
    details:
      "For interior projects we help you plan quantities and source paints from the Birla Opus range. Tell us the area, finish you want and timelines, and our team will get back with availability and pricing.",
    useCases: ["Apartments and villas", "Office interiors", "Retail and hospitality"],
    image: productImages.interiorPaintsPhoto,
    fallback: productImages.interiorPaints.src,
  },
  {
    slug: "exterior-paints",
    name: "Exterior Paints",
    enquiryName: "Exterior Paints",
    category: "paints",
    brand: "Birla Opus range",
    description: "Exterior paints for building facades and outdoor surfaces.",
    details:
      "We supply exterior paints from the Birla Opus range for new buildings and repainting work. Share the project scope and quantities, and we will confirm availability and pricing.",
    useCases: ["Building facades", "Residential exteriors", "Repainting projects"],
    image: productImages.exteriorPaintsPhoto,
    fallback: productImages.exteriorPaints.src,
  },
  {
    slug: "birla-opus-wall-putty",
    name: "Birla Opus Wall Putty",
    enquiryName: "Birla Opus Putty",
    category: "putty",
    brand: "Birla Opus",
    description: "Birla Opus wall putty for smooth surface preparation before painting.",
    details:
      "Wall putty from Birla Opus, supplied for builders, interior firms and painting contractors. Share your quantities and delivery location, and we will confirm availability and pricing.",
    useCases: ["Surface preparation", "New walls", "Interior finishing"],
    image: productImages.wallPuttyPhoto,
    fallback: productImages.wallPutty.src,
  },
  {
    slug: "construction-finishing-materials",
    name: "Construction Finishing Materials",
    enquiryName: "Construction Finishing Materials",
    category: "putty",
    brand: "",
    description: "Finishing materials to get walls and surfaces ready for paint and final handover.",
    details:
      "Putty, finishing materials and related supplies for builders, interior firms and painting contractors. Share your requirement list, quantities and delivery location, and we will confirm availability and pricing.",
    useCases: ["Surface preparation", "Wall finishing", "Project handover"],
    image: productImages.finishingPhoto,
    fallback: productImages.finishing.src,
  },
  {
    slug: "general-hardware",
    name: "General Hardware",
    enquiryName: "General Hardware",
    category: "hardware",
    brand: "",
    description: "Everyday hardware items for construction sites and interior work.",
    details:
      "We supply the general hardware that keeps a site running. Share your requirement list and we will confirm availability and pricing.",
    useCases: ["Construction sites", "Interior fit-outs", "Maintenance teams"],
    image: productImages.generalHardwarePhoto,
    fallback: productImages.hardware.src,
  },
  {
    slug: "construction-materials",
    name: "Construction Materials",
    enquiryName: "Construction Materials",
    category: "hardware",
    brand: "",
    description: "Construction materials supplied to builders and contractors across Hyderabad.",
    details:
      "Tell us what your project needs and the stage it is at. We will confirm which materials we can supply, along with availability and pricing.",
    useCases: ["Builders and developers", "Contractors", "Ongoing projects"],
    image: productImages.constructionMaterialsPhoto,
    fallback: productImages.constructionMaterials.src,
  },
  {
    slug: "project-specific-supplies",
    name: "Project-Specific Supplies",
    enquiryName: "Project-Specific Supplies",
    category: "hardware",
    brand: "",
    description: "Materials sourced to match the requirement list of a specific project.",
    details:
      "Every project is different. Share your bill of materials or requirement list, and our team will work out what we can source for you through our supplier network.",
    useCases: ["Custom requirement lists", "Phased deliveries", "Multi-site projects"],
    image: productImages.projectSuppliesPhoto,
    fallback: productImages.projectSupplies.src,
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

/** Home page category showcase (2×2 grid). */
export const categoryGroups: {
  title: string;
  description: string;
  items: string[];
  href: string;
  image: SiteImage;
  fallback: string;
}[] = [
  {
    title: "Pipes",
    description: "Plumbing and water-line pipes for building projects.",
    items: ["Vahini Pipes", "Supreme Pipes", "Astral Pipes", "Sudhakar Pipes"],
    href: "/products?category=pipes",
    image: categoryCardImages.pipes,
    fallback: productImages.vahiniPipes.src,
  },
  {
    title: "Electrical",
    description: "Electrical products from Havells, Polycab and Birla Orient.",
    items: ["Havells", "Polycab", "Birla Orient"],
    href: "/products?category=electrical",
    image: categoryCardImages.electrical,
    fallback: productImages.mcbs.src,
  },
  {
    title: "Paints",
    description: "Interior and exterior paints for finishing work.",
    items: ["Birla Opus Paints", "Interior Paints", "Exterior Paints"],
    href: "/products?category=paints",
    image: categoryCardImages.paints,
    fallback: productImages.paintRange.src,
  },
  {
    title: "Putty",
    description: "Wall putty for smooth surfaces.",
    items: ["Birla Opus Wall Putty"],
    href: "/products?category=putty",
    image: categoryCardImages.putty,
    fallback: productImages.wallPutty.src,
  },
];

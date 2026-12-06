import {
  BadgeCheck,
  Boxes,
  Building2,
  ClipboardList,
  Factory,
  Handshake,
  HardHat,
  Headset,
  IndianRupee,
  Megaphone,
  MonitorCog,
  PackageCheck,
  ShieldCheck,
  Sofa,
  Truck,
  Users,
  Warehouse,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { categoryCardImages, catalogImages, productImages, type SiteImage } from "./images";

/* ───────────── Supplier network (from the business architecture) ───────────── */

export type Brand = {
  name: string;
  slug: string;
  supplies: string;
  description: string;
  productHref: string;
  enquiryName: string;
};

/** Brands shown on the Brands page. */
export const brands: Brand[] = [
  {
    name: "Vahini",
    slug: "vahini",
    supplies: "Pipes",
    description:
      "Vahini pipes are a core part of our plumbing range, supplied to builders and contractors for water-line and plumbing work.",
    productHref: "/products/vahini-pipes",
    enquiryName: "Vahini Pipes",
  },
  {
    name: "Supreme",
    slug: "supreme",
    supplies: "Pipes",
    description:
      "Supreme pipes for plumbing and water-supply work, supplied to builders and plumbing contractors across Hyderabad.",
    productHref: "/products/supreme-pipes",
    enquiryName: "Supreme Pipes",
  },
  {
    name: "Astral",
    slug: "astral",
    supplies: "Pipes",
    description:
      "Astral pipes for plumbing and water-line requirements in residential, commercial and interior projects.",
    productHref: "/products/astral-pipes",
    enquiryName: "Astral Pipes",
  },
  {
    name: "Sudhakar",
    slug: "sudhakar",
    supplies: "Pipes",
    description:
      "Sudhakar pipes for building plumbing, drainage and water-supply requirements, supplied for project and bulk orders.",
    productHref: "/products/sudhakar-pipes",
    enquiryName: "Sudhakar Pipes",
  },
  {
    name: "Havells",
    slug: "havells",
    supplies: "Electricals",
    description:
      "Havells electrical products for residential, commercial and interior projects, supplied to builders and electrical contractors.",
    productHref: "/products/havells-electricals",
    enquiryName: "Havells electrical products",
  },
  {
    name: "Polycab",
    slug: "polycab",
    supplies: "Wires & Electricals",
    description:
      "Polycab wires, cables and electrical products for house wiring, commercial installations and bulk project orders.",
    productHref: "/products/polycab-electricals",
    enquiryName: "Polycab electrical products",
  },
  {
    name: "Birla Orient",
    slug: "birla-orient",
    supplies: "Electricals",
    description:
      "Birla Orient electrical products for homes, offices and interior fit-outs, supplied alongside our wider range.",
    productHref: "/products/birla-orient-electricals",
    enquiryName: "Birla Orient electrical products",
  },
  {
    name: "Birla Opus",
    slug: "birla-opus",
    supplies: "Paints & Putty",
    description:
      "Birla Opus paints and wall putty for interior and exterior finishing — supplied to builders, interior firms and painting contractors.",
    productHref: "/products/birla-opus-paints",
    enquiryName: "Birla Opus Paints",
  },
];

/** Complete supplier network, including product lines without a single named brand. */
export const supplierNetwork: { name: string; supplies: string }[] = [
  { name: "Vahini", supplies: "Pipes" },
  { name: "Supreme", supplies: "Pipes" },
  { name: "Astral", supplies: "Pipes" },
  { name: "Sudhakar", supplies: "Pipes" },
  { name: "Havells", supplies: "Electricals" },
  { name: "Polycab", supplies: "Wires & Electricals" },
  { name: "Birla Orient", supplies: "Electricals" },
  { name: "Birla Opus", supplies: "Paints & Putty" },
];

/* ───────────── Why choose us ───────────── */

export const whyChooseUs: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: BadgeCheck,
    title: "Trusted brands",
    text: "Vahini, Supreme, Astral, Sudhakar, Havells, Polycab, Birla Orient and Birla Opus — recognised names your clients already trust.",
  },
  {
    icon: ShieldCheck,
    title: "Genuine material",
    text: "Procurement through authorised dealer channels, so what reaches your site is what you ordered.",
  },
  {
    icon: Boxes,
    title: "One supplier, many categories",
    text: "Pipes, electricals, paints, putty and hardware from a single point of contact.",
  },
  {
    icon: Truck,
    title: "Delivery to your site",
    text: "Orders are processed and dispatched to project sites, planned around your work schedule.",
  },
  {
    icon: Handshake,
    title: "Built for B2B",
    text: "Relationship-based supply for builders, interior firms, contractors and paint units — not one-off retail.",
  },
  {
    icon: Headset,
    title: "Responsive support",
    text: "Quick answers on availability and pricing over phone and WhatsApp.",
  },
];

/* ───────────── Customer segments / industries ───────────── */

export type Segment = {
  slug: string;
  title: string;
  singular: string;
  icon: LucideIcon;
  image: SiteImage;
  summary: string;
  support: string[];
  products: string[];
};

export const segments: Segment[] = [
  {
    slug: "builders-developers",
    title: "Builders & Developers",
    singular: "builder / developer",
    icon: Building2,
    image: catalogImages.pipes,
    summary:
      "Steady material supply across every stage of a residential or commercial project — from plumbing and electricals to final finishes.",
    support: [
      "One supplier for pipes, electricals, paints, putty and hardware",
      "Planned, phased deliveries matched to your construction schedule",
      "Genuine products sourced through authorised dealers",
      "A single point of contact for repeat orders across sites",
    ],
    products: ["Pipes", "Cables & Wires", "MCBs", "Paints & Putty"],
  },
  {
    slug: "interior-firms",
    title: "Interior Designers & Interior Firms",
    singular: "interior design firm",
    icon: Sofa,
    image: productImages.interiorPaintsPhoto,
    summary:
      "Finishing materials and electricals for fit-outs, delivered to the timelines your clients expect.",
    support: [
      "Birla Opus paints and wall putty for premium finishes",
      "Havells, Polycab and Birla Orient electricals for fit-outs",
      "Help with quantity planning for each space",
      "Fast responses on availability over WhatsApp",
    ],
    products: ["Interior Paints", "Wall Putty", "Switches", "Electrical Accessories"],
  },
  {
    slug: "enamel-paint-units",
    title: "Enamel Paint Manufacturing Units",
    singular: "enamel paint unit",
    icon: Factory,
    image: productImages.birlaOpusPaintsPhoto,
    summary:
      "Dependable, repeat supply for units that use enamel paints and related materials in their operations.",
    support: [
      "Regular, scheduled supply so production keeps running",
      "Consistent sourcing from established brands",
      "Account-based ordering and support",
      "Flexible quantities as your volumes grow",
    ],
    products: ["Paints", "Finishing Materials", "General Hardware"],
  },
  {
    slug: "contractors",
    title: "Contractors",
    singular: "contractor",
    icon: HardHat,
    image: categoryCardImages.putty,
    summary:
      "Civil, plumbing and painting contractors get the materials they need without running between multiple shops.",
    support: [
      "Pipes, putty, paints and hardware from one source",
      "Deliveries straight to the work site",
      "Quick quotes for requirement lists",
      "Support for urgent, mid-project top-ups",
    ],
    products: ["Pipes", "Putty", "Paints", "Construction Materials"],
  },
  {
    slug: "electrical-contractors",
    title: "Electrical Contractors",
    singular: "electrical contractor",
    icon: Zap,
    image: categoryCardImages.electrical,
    summary:
      "Switches, MCBs, cables and accessories for complete electrical jobs — residential, commercial and interiors.",
    support: [
      "Havells, Polycab and Birla Orient electrical products",
      "MCBs and cables & wires for full installations",
      "Accessories to finish the job in one order",
      "Availability confirmed before dispatch",
    ],
    products: ["Switches", "MCBs", "Cables & Wires", "Electrical Accessories"],
  },
];

/* ───────────── Business operations workflow ───────────── */

export const operationsSteps: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Handshake,
    title: "Procurement",
    text: "Materials are procured from authorised dealers for genuine, reliable products.",
  },
  {
    icon: ClipboardList,
    title: "Inventory Management",
    text: "Stock levels, quality checks and timely reordering keep key items available.",
  },
  {
    icon: Warehouse,
    title: "Warehouse & Storage",
    text: "Organised, safe and efficient storage protects material quality.",
  },
  {
    icon: PackageCheck,
    title: "Order Processing",
    text: "Orders are confirmed, picked and checked against your requirement list.",
  },
  {
    icon: Truck,
    title: "Delivery & Dispatch",
    text: "Timely dispatch to project sites across Hyderabad.",
  },
  {
    icon: Headset,
    title: "Sales & Customer Support",
    text: "B2B relationship management, quotes and after-sales support.",
  },
];

/** Supporting systems behind the operation (from the business architecture). */
export const supportingSystems: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Users, title: "Team & Organisation", text: "Sales, purchase, accounts and warehouse roles." },
  { icon: MonitorCog, title: "Business Systems", text: "Inventory, orders, CRM and accounts." },
  { icon: Truck, title: "Logistics & Delivery", text: "Timely supply to project sites." },
  { icon: IndianRupee, title: "Finance & Cash Flow", text: "Working capital and credit control." },
  { icon: Megaphone, title: "Marketing & Customer Acquisition", text: "Direct sales, project tie-ups and referrals." },
  { icon: BadgeCheck, title: "Quality & Brand Tie-ups", text: "Authorised brands and reliable supply." },
];

/** What the business tracks internally (no figures published). */
export const kpis: string[] = [
  "Monthly revenue",
  "Number of active customers",
  "Inventory turnover",
  "Gross & net profit margin",
  "On-time delivery %",
  "Customer satisfaction",
];

/* ───────────── Testimonials ───────────── */

/**
 * Only add genuine testimonials, with the client's permission.
 * While this list is empty, the site shows an honest "feedback coming soon" panel.
 */
export const testimonials: { quote: string; name: string; role: string; company?: string }[] = [];

/* ───────────── Auto-scrolling carousel ───────────── */

export const carouselSlides: { title: string; caption: string; image: SiteImage; fallback?: string }[] = [
  { title: "Pipes & plumbing", caption: "Vahini · Supreme · Astral · Sudhakar", image: productImages.pipesDisplay },
  { title: "Electrical products", caption: "Havells · Polycab · Birla Orient", image: categoryCardImages.electrical },
  { title: "Paints & wall finishes", caption: "Birla Opus", image: productImages.birlaOpusPaintsPhoto },
  { title: "Wall putty", caption: "Surface preparation", image: productImages.wallPuttyPhoto },
  { title: "Wires & cables", caption: "Electrical cabling", image: productImages.polycabElectricals },
  { title: "Switches & sockets", caption: "Modular switches", image: productImages.birlaOrientElectricals },
  { title: "Interior paints", caption: "Wall paint & colours", image: productImages.interiorPaintsPhoto },
  { title: "Circuit breakers", caption: "MCBs & distribution", image: productImages.havellsElectricals },
  { title: "Exterior paints", caption: "Weather coat", image: productImages.exteriorPaintsPhoto },
];

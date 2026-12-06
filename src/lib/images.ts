/**
 * Photography registry.
 *
 * All photos are free-to-use stock photography from Pexels (pexels.com/license),
 * chosen to match each product category. To use your own photos, put them in
 * /public/images and replace a `src` below with e.g. "/images/vahini-pipes.jpg".
 * Every image has a designed fallback, so a broken link never shows a broken icon.
 */

export type SiteImage = { src: string; alt: string };

const px = (id: number, file?: string) =>
  `https://images.pexels.com/photos/${id}/${file ?? `pexels-photo-${id}.jpeg`}`;

export const images = {
  hero: {
    src: px(16532727, "pexels-photo-16532727/free-photo-of-crane-over-residential-building.jpeg"),
    alt: "Tower crane over a residential building under construction at sunset",
  },
  buildingFacade: {
    src: px(2497637),
    alt: "Modern apartment building facade with balconies and glass windows",
  },
  siteTeam: {
    src: px(544971),
    alt: "Construction workers in safety vests reviewing blueprints on site",
  },
  sitePlanning: {
    src: px(8961260),
    alt: "Two site engineers in safety gear discussing plans on a construction site",
  },
  pipes: {
    src: px(16509869, "pexels-photo-16509869/free-photo-of-close-up-of-man-using-a-spanner.jpeg"),
    alt: "Technician fitting pipes with a spanner",
  },
  pipesIndustrial: {
    src: px(7937300),
    alt: "Close-up of a plumbing line with a pressure gauge and pipes",
  },
  switches: {
    src: px(927546),
    alt: "Modular light switch on a wall in warm light",
  },
  switchMinimal: {
    src: px(33928585, "pexels-photo-33928585/free-photo-of-minimalist-light-switch-in-shadow-play.jpeg"),
    alt: "Minimal wall switch on a textured wall",
  },
  mcb: {
    src: px(5767595),
    alt: "Distribution board with miniature circuit breakers and wiring",
  },
  cables: {
    src: px(257736),
    alt: "Electrician connecting colour-coded wires in a circuit breaker panel",
  },
  paintRoller: {
    src: px(5583116),
    alt: "Hand painting a wall with a paint roller",
  },
  interiorPainting: {
    src: px(7218029),
    alt: "Interior wall being painted with rollers during a renovation",
  },
  wallFinish: {
    src: px(1669754),
    alt: "Paint roller applying a smooth white finish to a wall",
  },
  puttyTray: {
    src: px(5691700),
    alt: "Roller in a tray of white wall coating ready for surface preparation",
  },
  hardwareTools: {
    src: px(5484721),
    alt: "Flat lay of hammer, gloves and essential hardware tools",
  },
  hardwareBench: {
    src: px(15360461, "pexels-photo-15360461/free-photo-of-hammer-pincers-and-screw.jpeg"),
    alt: "Hammer, screws, pincers and tape measure on a workbench",
  },
  interior: {
    src: px(6908500),
    alt: "Contemporary living room interior with a soft sofa and timber table",
  },
  interiorLiving: {
    src: px(7060811),
    alt: "Spacious modern apartment living room with sofa and armchair",
  },
  industrial: {
    src: px(1145434),
    alt: "Metal fabrication with sparks in an industrial workshop",
  },
  warehouse: {
    src: px(4483610),
    alt: "Warehouse with organised shelves of stocked materials",
  },
  warehouseRacks: {
    src: px(4483608),
    alt: "Organised warehouse racks and pallets",
  },
  inventory: {
    src: px(4484155),
    alt: "Warehouse staff scanning stock with a tablet for inventory control",
  },
  dispatch: {
    src: px(4483862),
    alt: "Warehouse team handling boxed goods for dispatch",
  },
} satisfies Record<string, SiteImage>;

export type ImageKey = keyof typeof images;

/**
 * Product images — studio-style renders stored in /public/images/products,
 * so they load instantly and work on any host. Packaging is intentionally
 * unbranded. To use real product photos, save them with the same file name
 * (or change the path here).
 */
const product = (slug: string, alt: string): SiteImage => ({ src: `/images/products/${slug}.webp`, alt });

export const productImages = {
  vahiniPipes: product("vahini-pipes", "Vahini PVC pipes in white and grey in a warehouse"),
  sudhakarPipes: product("sudhakar-pipes", "White pipes lying side by side"),
  supremePipes: product("supreme-pipes", "Supreme pipes and fittings in a showroom"),
  pipesDisplay: product("pipes-display", "Display of grey and cream plumbing pipes and fittings"),
  astralPipes: product("astral-pipes", "Stack of cream-coloured pipes, ends facing forward"),
  orientSwitches: product("orient-switches", "White modular switch plate with four switches and a socket"),
  electricalAccessories: product("electrical-accessories", "Switch-and-socket plate, three-pin plug top and insulation tape rolls"),
  mcbs: product("mcbs", "Row of miniature circuit breakers mounted on a DIN rail"),
  cables: product("cables-and-wires", "Coils of blue, yellow and red electrical wire"),
  havellsElectricals: product("havells-electricals", "Modular switches, MCBs, distribution board and wire coils on display"),
  polycabElectricals: product("polycab-electricals", "Coils of red, blue, yellow and green wire with power cables"),
  birlaOrientElectricals: product("birla-orient-electricals", "Switch plates, sockets, MCBs and a distribution board in a showroom"),
  paintRange: product("birla-opus-paints", "Three paint buckets for interior, exterior and emulsion finishes"),
  interiorPaints: product("interior-paints", "Interior wall paint bucket with a colour fan deck and paint roller"),
  exteriorPaints: product("exterior-paints", "Exterior paint bucket with weather-coat colour swatches"),
  birlaOpusPaintsPhoto: product("birla-opus-paints-photo", "Birla Opus paint buckets with a colour fan deck and paint roller"),
  interiorPaintsPhoto: product("interior-paints-photo", "Paint bucket and colour fan deck in a living room with a blue feature wall"),
  exteriorPaintsPhoto: product("exterior-paints-photo", "Paint bucket, roller and colour fan deck in front of a freshly painted house"),
  wallPutty: product("birla-opus-wall-putty", "Wall putty bag with a putty knife and smooth white putty"),
  finishing: product("construction-finishing-materials", "Finishing tools: trowel, putty knife, abrasive paper and a finish coat tub"),
  wallPuttyPhoto: product("birla-opus-wall-putty-photo", "Birla Opus wall putty bags with a heap of putty powder and a trowel"),
  finishingPhoto: product("construction-finishing-materials-photo", "Putty and finishing material bags, tubs, trowels and tiles on a site floor"),
  astralPipesPhoto: product("astral-pipes-photo", "White, cream CPVC and grey pipes with elbows, tees, unions and a ball valve"),
  sudhakarPipesPhoto: product("sudhakar-pipes-photo", "White PVC pipes, blue and black HDPE pipes and coils in a warehouse"),
  generalHardwarePhoto: product("general-hardware-photo", "Hand tools, bolts, nuts, nails, hinges and a door handle on a workbench"),
  constructionMaterialsPhoto: product("construction-materials-photo", "Steel bars, cement bags, blocks, bricks, sand, aggregate and pipes at a building site"),
  projectSuppliesPhoto: product("project-specific-supplies-photo", "Pipes, wires, MCBs, switches, paint, putty, fittings and hardware in front of a building under construction"),
  hardware: product("general-hardware", "Claw hammer, screws, nuts and a measuring tape"),
  constructionMaterials: product("construction-materials", "Cement bags beside a stack of red bricks"),
  projectSupplies: product("project-specific-supplies", "Requirement checklist on a clipboard beside packed cartons"),
} satisfies Record<string, SiteImage>;


/** Catalog images for the four Home page category cards (stored in /public/images/catalog). */
export const catalogImages = {
  pipes: { src: "/images/catalog/pipes.webp", alt: "PVC, CPVC and HDPE pipes with fittings in a warehouse" },
  electrical: { src: "/images/catalog/electrical.webp", alt: "Switch plate, miniature circuit breakers and coils of electrical wire" },
  paints: { src: "/images/catalog/paints.webp", alt: "Interior, emulsion and exterior paint buckets with a paint roller" },
  putty: { src: "/images/catalog/putty.webp", alt: "Wall putty bags with a putty knife" },
} satisfies Record<string, SiteImage>;

/** Photos for the four category cards in the Home hero (stored in /public/images/catalog). */
export const categoryCardImages = {
  pipes: { src: "/images/catalog/card-pipes.webp", alt: "Warehouse aisle with racks of PVC pipes and fittings" },
  electrical: { src: "/images/catalog/card-electrical.webp", alt: "Electrical room with conduits, panels and distribution boxes" },
  paints: { src: "/images/catalog/card-paints.webp", alt: "Freshly painted modern house with a pool" },
  putty: { src: "/images/catalog/card-putty.webp", alt: "Wall being plastered and finished smooth with putty" },
} satisfies Record<string, SiteImage>;

/** Scene images for the customer-segment cards (stored in /public/images/segments). */
export const segmentImages = {
  builders: { src: "/images/segments/builders-developers.webp", alt: "Apartment buildings under construction with a tower crane and scaffolding" },
  interiors: { src: "/images/segments/interior-firms.webp", alt: "Finished modern living room with sofa, artwork and floor lamp" },
  enamel: { src: "/images/segments/enamel-paint-units.webp", alt: "Paint manufacturing unit with coloured paint drums" },
  contractors: { src: "/images/segments/contractors.webp", alt: "Cement bag, trowel, bricks and a safety helmet" },
  electrical: { src: "/images/segments/electrical-contractors.webp", alt: "Distribution board with MCBs and coils of electrical wire" },
} satisfies Record<string, SiteImage>;

import type { Metadata } from "next";
import { Suspense } from "react";
import { Info } from "lucide-react";
import { images } from "@/lib/images";
import { products } from "@/lib/products";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import { PageHero } from "@/components/sections/PageHero";
import { CTABanner } from "@/components/sections/CTABanner";
import { ProductsExplorer } from "@/components/products/ProductsExplorer";
import { ProductCard } from "@/components/products/ProductCard";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = pageMetadata({
  title: "Products & Solutions",
  description:
    "Pipes, Havells, Polycab and Birla Orient electricals, Birla Opus paints and wall putty, and construction hardware — supplied to builders, interior firms and contractors in Hyderabad.",
  path: "/products",
  keywords: [
    "Vahini pipes Hyderabad", "Supreme pipes Hyderabad", "Astral pipes Hyderabad", "Sudhakar pipes Hyderabad",
    "PVC pipe dealer Hyderabad", "CPVC pipe supplier Hyderabad", "SWR pipes Hyderabad",
    "Havells wires Hyderabad", "Polycab wires Hyderabad", "Birla Orient switches Hyderabad",
    "electrical cables supplier Hyderabad", "MCB distributor Hyderabad",
    "Birla Opus paint dealer Hyderabad", "wall putty supplier Hyderabad", "interior paint Hyderabad",
    "construction hardware Hyderabad", "plumbing material Hyderabad",
    "buy pipes online Hyderabad", "building materials wholesale Hyderabad",
  ],
});

export default function ProductsPage() {
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${siteConfig.name} products`,
    itemListElement: products.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${siteConfig.url}/products/${p.slug}`,
      name: p.name,
    })),
  };

  return (
    <>
      <PageHero
        eyebrow="Products & solutions"
        title="Construction and interior materials from brands you trust"
        description="Browse our product range by category. Every product can be enquired about instantly on WhatsApp — we confirm availability and pricing for your exact requirement."
        image={images.warehouseRacks}
        breadcrumb={[{ name: "Products", path: "/products" }]}
      />

      <section className="section">
        <div className="container-page">
          {/* Filter state lives in the URL; Suspense lets the page render statically */}
          <Suspense
            fallback={
              <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {products.map((p) => (
                  <ProductCard key={p.slug} product={p} />
                ))}
              </div>
            }
          >
            <ProductsExplorer />
          </Suspense>

          <div className="mx-auto mt-14 flex max-w-3xl items-start gap-3 rounded-2xl border border-line bg-mist p-5 text-sm text-slate-text">
            <Info className="mt-0.5 size-5 shrink-0 text-navy" aria-hidden="true" />
            <p>
              Prices, stock and technical specifications vary by size, brand and quantity, so we confirm them for each
              enquiry. Share your requirement list and we will respond with current availability and pricing.
            </p>
          </div>
        </div>
      </section>

      <CTABanner title="Can't find a product?" description="We source project-specific supplies through our dealer network. Send us your list and we'll check what we can supply." />
      <JsonLd data={itemList} />
    </>
  );
}

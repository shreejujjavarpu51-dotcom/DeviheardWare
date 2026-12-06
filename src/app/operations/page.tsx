import type { Metadata } from "next";
import { Gauge } from "lucide-react";
import { kpis, supportingSystems } from "@/lib/content";
import { categoryCardImages, images, productImages } from "@/lib/images";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { OperationsTimeline } from "@/components/sections/OperationsTimeline";
import { CTABanner } from "@/components/sections/CTABanner";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { SafeImage } from "@/components/ui/SafeImage";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = pageMetadata({
  title: "Business Operations",
  description:
    "How Devi Hardware operates: procurement from authorised dealers, inventory management, warehouse and storage, order processing, delivery and dispatch, and B2B customer support.",
  path: "/operations",
});

const gallery = [
  { image: productImages.pipesDisplay, title: "Inventory management", text: "Stock, quality checks and timely reorders." },
  { image: categoryCardImages.pipes, title: "Warehouse & storage", text: "Organised, safe and efficient." },
  { image: productImages.constructionMaterialsPhoto, title: "Order processing & dispatch", text: "Checked, packed and sent to site." },
];

export default function OperationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Business operations"
        title="A clear process from procurement to your project site"
        description="Behind every delivery is a structured workflow designed for genuine products, reliable stock and on-time supply."
        image={images.warehouse}
        breadcrumb={[{ name: "Operations", path: "/operations" }]}
      />

      <section className="section">
        <div className="container-page">
          <SectionHeading
            eyebrow="Our workflow"
            title="Six steps to reliable supply"
            description="Every order follows the same proven path, so you know what to expect each time."
          />
          <div className="mt-16">
            <OperationsTimeline />
          </div>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="container-page">
          <RevealGroup className="grid gap-6 md:grid-cols-3">
            {gallery.map((g) => (
              <RevealItem key={g.title}>
                <figure className="group overflow-hidden rounded-3xl bg-white shadow-card">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <SafeImage
                      src={g.image.src}
                      alt={g.image.alt}
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="transition-transform duration-700 group-hover:scale-105"
                      label={g.title}
                    />
                  </div>
                  <figcaption className="p-6">
                    <p className="font-display text-lg font-bold text-navy">{g.title}</p>
                    <p className="mt-1 text-sm text-slate-text">{g.text}</p>
                  </figcaption>
                </figure>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <SectionHeading
            eyebrow="Supporting systems"
            title="The foundations that keep supply running"
            description="Six supporting systems strengthen our day-to-day operations as we grow."
          />
          <RevealGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {supportingSystems.map(({ icon: Icon, title, text }) => (
              <RevealItem key={title}>
                <div className="group flex h-full gap-5 rounded-2xl border border-line bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-navy/20">
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-navy-50 text-navy transition-colors group-hover:bg-navy group-hover:text-white">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold">{title}</h3>
                    <p className="mt-1 text-[0.95rem] text-slate-text">{text}</p>
                  </div>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal className="mt-12">
            <div className="flex flex-col gap-6 rounded-3xl bg-navy p-8 text-white sm:p-10 lg:flex-row lg:items-center">
              <div className="flex items-center gap-4 lg:w-80 lg:shrink-0">
                <span className="grid size-14 place-items-center rounded-2xl bg-brand-red">
                  <Gauge className="size-7" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-xl font-bold text-white">What we measure</h2>
                  <p className="text-sm text-white/70">Key indicators we track to improve service</p>
                </div>
              </div>
              <ul className="flex flex-wrap gap-2.5">
                {kpis.map((k) => (
                  <li key={k} className="rounded-full bg-white/10 px-4 py-2 text-sm font-medium ring-1 ring-white/15">
                    {k}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <CTABanner />
    </>
  );
}

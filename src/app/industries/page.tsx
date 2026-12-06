import type { Metadata } from "next";
import { CircleCheck } from "lucide-react";
import { segments } from "@/lib/content";
import { images } from "@/lib/images";
import { pageMetadata } from "@/lib/seo";
import { segmentWhatsappUrl } from "@/lib/whatsapp";
import { PageHero } from "@/components/sections/PageHero";
import { CTABanner } from "@/components/sections/CTABanner";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SafeImage } from "@/components/ui/SafeImage";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { cn } from "@/lib/cn";

export const metadata: Metadata = pageMetadata({
  title: "Industries We Serve",
  description:
    "Construction material supply for builders and developers, interior firms, enamel paint manufacturing units, contractors and electrical contractors in Hyderabad.",
  path: "/industries",
  keywords: [
    "building material supplier for builders Hyderabad",
    "construction material for real estate developers Hyderabad",
    "interior material supplier Hyderabad",
    "hardware for interior designers Hyderabad",
    "electrical contractor supplies Hyderabad",
    "material supplier for contractors Hyderabad",
    "enamel paint raw material Hyderabad",
    "paint manufacturing unit supplies Hyderabad",
    "B2B hardware for construction companies Hyderabad",
    "bulk material supply Hyderabad",
  ],
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries we serve"
        title="Supply tailored to the way you build"
        description="Every customer segment works differently. Here's how Devi Hardware supports each one."
        image={images.sitePlanning}
        breadcrumb={[{ name: "Industries", path: "/industries" }]}
      >
        <nav aria-label="Jump to industry" className="flex flex-wrap gap-2">
          {segments.map((s) => (
            <a
              key={s.slug}
              href={`#${s.slug}`}
              className="rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white ring-1 ring-white/20 transition-colors hover:bg-white hover:text-navy"
            >
              {s.title}
            </a>
          ))}
        </nav>
      </PageHero>

      <div className="py-8 sm:py-12">
        {segments.map((seg, i) => {
          const Icon = seg.icon;
          const reverse = i % 2 === 1;
          return (
            <section key={seg.slug} id={seg.slug} className="scroll-mt-28 py-12 sm:py-16" aria-labelledby={`${seg.slug}-title`}>
              <div className="container-page grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <Reveal className={cn("relative", reverse && "lg:order-2")}>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-card">
                    <SafeImage src={seg.image.src} alt={seg.image.alt} sizes="(min-width: 1024px) 50vw, 100vw" label={seg.title} />
                  </div>
                  <span
                    className={cn(
                      "absolute -bottom-6 grid size-20 place-items-center rounded-2xl bg-brand-red text-white shadow-card-hover ring-8 ring-white",
                      reverse ? "-left-2 sm:-left-6" : "-right-2 sm:-right-6",
                    )}
                  >
                    <Icon className="size-9" aria-hidden="true" />
                  </span>
                </Reveal>

                <Reveal delay={0.1}>
                  <p className="font-display text-sm font-bold tracking-[0.18em] text-brand-red">
                    {String(i + 1).padStart(2, "0")} / {String(segments.length).padStart(2, "0")}
                  </p>
                  <h2 id={`${seg.slug}-title`} className="mt-3 text-3xl leading-tight font-extrabold sm:text-4xl">
                    {seg.title}
                  </h2>
                  <p className="mt-4 text-lg leading-relaxed text-slate-text">{seg.summary}</p>
                  <h3 className="mt-7 text-sm font-bold tracking-[0.14em] text-navy uppercase">How we support you</h3>
                  <ul className="mt-4 space-y-3">
                    {seg.support.map((s) => (
                      <li key={s} className="flex gap-3">
                        <CircleCheck className="mt-0.5 size-5 shrink-0 text-success" aria-hidden="true" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {seg.products.map((p) => (
                      <span key={p} className="rounded-full bg-navy-50 px-3.5 py-1.5 text-sm font-medium text-navy">
                        {p}
                      </span>
                    ))}
                  </div>
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <ButtonLink href={segmentWhatsappUrl(seg.singular)} external variant="whatsapp">
                      <WhatsAppIcon className="size-5" />
                      Discuss supply on WhatsApp
                    </ButtonLink>
                    <ButtonLink href="/products" variant="outline">
                      View products
                    </ButtonLink>
                  </div>
                </Reveal>
              </div>
            </section>
          );
        })}
      </div>

      <CTABanner />
    </>
  );
}

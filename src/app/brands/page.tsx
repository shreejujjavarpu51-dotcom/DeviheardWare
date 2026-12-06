import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { brands } from "@/lib/content";
import { images } from "@/lib/images";
import { pageMetadata } from "@/lib/seo";
import { productWhatsappUrl } from "@/lib/whatsapp";
import { PageHero } from "@/components/sections/PageHero";
import { CTABanner } from "@/components/sections/CTABanner";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";

export const metadata: Metadata = pageMetadata({
  title: "Brands & Suppliers",
  description:
    "Brands supplied by Devi Hardware in Hyderabad: Vahini, Supreme, Astral and Sudhakar pipes, Havells, Polycab and Birla Orient electricals, and Birla Opus paints and putty.",
  path: "/brands",
  keywords: [
    "Vahini pipes dealer Hyderabad", "Supreme pipes dealer Hyderabad",
    "Astral pipes dealer Hyderabad", "Sudhakar pipes dealer Hyderabad",
    "Havells authorized dealer Hyderabad", "Polycab authorized dealer Hyderabad",
    "Birla Orient authorized dealer Hyderabad", "Birla Opus paint dealer Hyderabad",
    "authorised pipe dealer Hyderabad", "authorised electrical dealer Hyderabad",
    "branded hardware Hyderabad", "genuine construction materials Hyderabad",
  ],
});

export default function BrandsPage() {
  return (
    <>
      <PageHero
        eyebrow="Brands & suppliers"
        title="Established brands, supplied with care"
        description="We source through authorised dealer networks so that every order carries the quality our customers expect from these names."
        image={images.warehouse}
        breadcrumb={[{ name: "Brands", path: "/brands" }]}
      />

      <section className="section">
        <div className="container-page">
          <SectionHeading
            eyebrow="Our brand partners"
            title="The brands behind our supply"
            description="Pipes, switches, paints and putty from names that builders, interior firms and contractors already trust."
          />

          <RevealGroup className="mt-14 grid gap-6 md:grid-cols-2">
            {brands.map((b) => (
              <RevealItem key={b.slug}>
                <article
                  id={b.slug}
                  className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white p-8 shadow-card transition-all duration-500 hover:-translate-y-1 hover:shadow-card-hover sm:p-10"
                >
                  <div className="absolute top-0 right-0 h-1.5 w-0 bg-brand-red transition-all duration-500 group-hover:w-full" aria-hidden="true" />
                  {/* Typeset wordmark — official logos can be added once usage permission is confirmed */}
                  <div className="flex h-32 flex-col items-center justify-center rounded-2xl bg-mist ring-1 ring-line">
                    <h2 className="font-display text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">{b.name}</h2>
                    <span className="mt-2 rounded-full bg-brand-red-50 px-3 py-1 text-xs font-bold tracking-wide text-brand-red uppercase">
                      {b.supplies}
                    </span>
                  </div>
                  <p className="mt-6 flex-1 leading-relaxed text-slate-text">{b.description}</p>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <Link
                      href={b.productHref}
                      className="inline-flex h-11 items-center gap-2 rounded-xl border border-navy/15 px-5 text-sm font-semibold text-navy transition-colors hover:border-navy hover:bg-navy-50"
                    >
                      View products <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                    <a
                      href={productWhatsappUrl(b.enquiryName)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center gap-2 rounded-xl bg-whatsapp px-5 text-sm font-semibold text-white transition-colors hover:bg-whatsapp-dark"
                    >
                      <WhatsAppIcon className="size-4" /> Enquire
                    </a>
                  </div>
                </article>
              </RevealItem>
            ))}
          </RevealGroup>


          <p className="mx-auto mt-10 max-w-2xl text-center text-sm text-slate-text">
            Brand names are trademarks of their respective owners and are used here to identify the products we supply.
            Products are procured through authorised dealer channels.
          </p>
        </div>
      </section>

      <CTABanner title="Looking for a specific brand?" description="Tell us the brand and product you need — we'll confirm availability and pricing quickly." />
    </>
  );
}

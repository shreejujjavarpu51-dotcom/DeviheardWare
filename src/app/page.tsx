import type { Metadata } from "next";
import { carouselSlides } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { Hero } from "@/components/sections/Hero";
import { IntroSection } from "@/components/sections/IntroSection";
import { ImageCarousel } from "@/components/sections/ImageCarousel";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { SegmentsSection } from "@/components/sections/SegmentsSection";
import { Testimonials } from "@/components/sections/Testimonials";
import { ContactSection } from "@/components/sections/ContactSection";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Hardware & Construction Material Suppliers in Hyderabad",
    description:
      "B2B supplier of pipes, electrical supplies, paints, putty and construction materials in Hyderabad. Trusted brands — Vahini, Supreme, Astral, Sudhakar, Havells, Polycab, Birla Orient and Birla Opus — for builders, interior firms and contractors.",
    path: "/",
    keywords: [
      "hardware supplier near me Hyderabad",
      "construction material shop Hyderabad",
      "building material dealer Hyderabad",
      "Vahini pipes dealer Hyderabad",
      "Supreme pipes dealer Hyderabad",
      "Astral pipes dealer Hyderabad",
      "Havells dealer Hyderabad",
      "Polycab dealer Hyderabad",
      "Birla Orient dealer Hyderabad",
      "wholesale hardware Hyderabad",
      "B2B construction supply Hyderabad",
      "pipes electrical paint supplier Hyderabad",
    ],
  }),
  // The home page uses the full default title from the root layout
  title: { absolute: "Devi Hardware | Hardware & Construction Material Suppliers in Hyderabad" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <IntroSection />

      <section className="section overflow-hidden bg-mist pb-16" aria-labelledby="gallery-heading">
        <div className="container-page">
          <SectionHeading
            align="left"
            eyebrow="From site to finish"
            title={<span id="gallery-heading">Materials for every stage of construction</span>}
            description="From structural work and plumbing to electricals, paints and interiors — a look at the areas we supply."
          />
        </div>
        <div className="mt-12">
          <ImageCarousel slides={carouselSlides} label="Construction and product gallery" />
        </div>
      </section>

      <WhyChooseUs />
      <SegmentsSection />


      <Testimonials />
      <ContactSection />
    </>
  );
}

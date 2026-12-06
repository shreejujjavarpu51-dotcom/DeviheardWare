import type { Metadata } from "next";
import { CircleCheck, Eye, Handshake, MapPin, ShieldCheck, Target, Users } from "lucide-react";
import { supplierNetwork } from "@/lib/content";
import { images, productImages } from "@/lib/images";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/sections/PageHero";
import { CTABanner } from "@/components/sections/CTABanner";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { SafeImage } from "@/components/ui/SafeImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = pageMetadata({
  title: "About Us",
  description:
    "Devi Hardware is a Hyderabad-based B2B supplier of construction and interior materials, sourcing pipes, electricals, paints and putty through authorised dealer networks and trusted brands.",
  path: "/about",
  keywords: [
    "About Devi Hardware",
    "Devi Hardware Hyderabad company",
    "B2B construction supplier Hyderabad",
    "trusted hardware supplier Hyderabad",
    "reliable building material dealer Hyderabad",
    "hardware company Hyderabad",
    "construction supply company Hyderabad",
  ],
});

const values = [
  {
    icon: ShieldCheck,
    title: "Quality commitment",
    text: "We procure from authorised dealers and established brands, and check orders against your requirement list before dispatch — so the material on site is genuine and correct.",
  },
  {
    icon: Users,
    title: "Customer-first approach",
    text: "We listen to how each customer works — their schedules, sites and preferred brands — and plan supply around them, with quick answers over phone and WhatsApp.",
  },
  {
    icon: Handshake,
    title: "B2B business model",
    text: "We build long-term supply relationships with builders, interior firms, contractors and enamel paint units, with account-based ordering and dependable repeat supply.",
  },
  {
    icon: MapPin,
    title: "Hyderabad operations",
    text: "Based in Hyderabad, Telangana, we serve project sites across the city with organised storage, order processing and timely dispatch.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Devi Hardware"
        title="Your Reliable Partner in Construction and Interior Solutions."
        description="A quality-focused B2B supplier of construction and interior materials, serving Hyderabad through authorised dealer networks and trusted brands."
        image={images.siteTeam}
        breadcrumb={[{ name: "About", path: "/about" }]}
      />

      {/* Company introduction */}
      <section className="section">
        <div className="container-page grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="eyebrow">Company introduction</p>
            <h2 className="mt-4 text-3xl leading-tight font-extrabold sm:text-4xl">
              Supplying the materials that bring projects to life
            </h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-slate-text">
              <p>
                Devi Hardware is a Hyderabad-based supplier of construction materials, hardware, electrical
                products, paints, putty and interior solutions. We work with businesses — builders, interior designers,
                contractors, electrical contractors and enamel paint manufacturing units.
              </p>
              <p>
                Our approach is simple: source from authorised dealers and trusted brands, keep inventory organised,
                and deliver to site on time. That lets our customers focus on building, while we take care of supply.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-mist shadow-card">
              <SafeImage src={productImages.pipesDisplay.src} alt={productImages.pipesDisplay.alt} sizes="(min-width: 1024px) 50vw, 100vw" />
            </div>
            <div className="absolute -bottom-6 left-6 right-6 rounded-2xl bg-white p-5 shadow-card-hover sm:left-auto sm:w-72">
              <p className="text-xs font-semibold tracking-[0.14em] text-brand-red uppercase">Our promise</p>
              <p className="mt-1 font-display text-lg font-bold text-navy">
                Quality Materials. Trusted Brands. Reliable Partnerships.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Vision & mission */}
      <section className="section bg-mist">
        <div className="container-page">
          <SectionHeading eyebrow="Vision & mission" title="What drives us" />
          <RevealGroup className="mt-14 grid gap-6 md:grid-cols-2">
            <RevealItem>
              <div className="h-full rounded-3xl bg-navy p-9 text-white shadow-card-hover">
                <span className="grid size-14 place-items-center rounded-2xl bg-brand-red">
                  <Eye className="size-7" aria-hidden="true" />
                </span>
                <h3 className="mt-6 text-2xl font-extrabold text-white">Our vision</h3>
                <p className="mt-4 text-lg leading-relaxed text-white/80">
                  To grow from a trusted local supplier into a leading B2B construction and interior materials partner
                  in Hyderabad — serving 50 builders, 50 interior firms and 50 enamel paint users with reliable supply,
                  the best brands and superior service.
                </p>
              </div>
            </RevealItem>
            <RevealItem>
              <div className="h-full rounded-3xl border border-line bg-white p-9 shadow-card">
                <span className="grid size-14 place-items-center rounded-2xl bg-navy text-white">
                  <Target className="size-7" aria-hidden="true" />
                </span>
                <h3 className="mt-6 text-2xl font-extrabold">Our mission</h3>
                <ul className="mt-4 space-y-3 text-lg text-slate-text">
                  {[
                    "Supply genuine products from authorised dealers and trusted brands",
                    "Make sourcing simple with one partner for many categories",
                    "Deliver on time, every time, to project sites across Hyderabad",
                    "Build long-term relationships founded on trust and service",
                  ].map((m) => (
                    <li key={m} className="flex gap-3">
                      <CircleCheck className="mt-1 size-5 shrink-0 text-success" aria-hidden="true" />
                      {m}
                    </li>
                  ))}
                </ul>
              </div>
            </RevealItem>
          </RevealGroup>
        </div>
      </section>

      {/* Supplier network */}
      <section className="section">
        <div className="container-page grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              align="left"
              eyebrow="Supplier network"
              title="Trusted brands, sourced through authorised channels"
              description="Our supplier network covers the essentials of every building project — plumbing, electricals, paints and finishing."
            />
            <Reveal delay={0.1} className="mt-8">
              <ButtonLink href="/brands" variant="navy">
                Explore our brands
              </ButtonLink>
            </Reveal>
          </div>
          <RevealGroup as="ul" className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {supplierNetwork.map((s, i) => (
              <RevealItem as="li" key={s.name}>
                <div className="flex h-full items-center gap-4 rounded-2xl border border-line bg-white p-5 shadow-card transition-transform duration-300 hover:-translate-y-1">
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-navy-50 font-display text-lg font-extrabold text-navy">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span className="block font-display text-lg font-bold text-navy">{s.name}</span>
                    <span className="text-sm text-slate-text">{s.supplies}</span>
                  </span>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Values */}
      <section className="section bg-navy-950 text-white">
        <div className="container-page">
          <SectionHeading tone="light" eyebrow="How we work" title="Built on quality, service and partnership" />
          <RevealGroup className="mt-14 grid gap-5 md:grid-cols-2">
            {values.map(({ icon: Icon, title, text }) => (
              <RevealItem key={title}>
                <div className="flex h-full gap-5 rounded-2xl border border-white/10 bg-white/[0.04] p-7">
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-red">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-xl font-bold text-white">{title}</h3>
                    <p className="mt-2 leading-relaxed text-white/70">{text}</p>
                  </div>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <CTABanner />
    </>
  );
}

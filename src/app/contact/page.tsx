import type { Metadata } from "next";
import { Clock, MessageCircle, PhoneCall } from "lucide-react";
import { images } from "@/lib/images";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";
import { PageHero } from "@/components/sections/PageHero";
import { ContactDetails } from "@/components/contact/ContactDetails";
import { ContactForm } from "@/components/contact/ContactForm";
import { MapEmbed } from "@/components/contact/MapEmbed";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us",
  description: `Contact Devi Hardware, Hyderabad, for pipes, electrical supplies, paints, putty and construction materials. Call or WhatsApp ${siteConfig.phone.display}.`,
  path: "/contact",
  keywords: [
    "contact hardware supplier Hyderabad",
    "construction material enquiry Hyderabad",
    "hardware supplier phone number Hyderabad",
    "building material supplier WhatsApp Hyderabad",
    "get hardware quote Hyderabad",
    "pipe supplier contact Hyderabad",
    "electrical material enquiry Hyderabad",
    "paint supplier contact Hyderabad",
  ],
});

const steps = [
  { icon: MessageCircle, title: "Share your requirement", text: "Use the form, WhatsApp or a quick call." },
  { icon: Clock, title: "We check availability", text: "Our team confirms stock and pricing for your list." },
  { icon: PhoneCall, title: "Confirm & schedule", text: "Agree the order and delivery to your site." },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="Let's discuss your material requirements"
        description="Reach our team for availability, pricing and supply planning. WhatsApp is the fastest way to get a response."
        image={images.sitePlanning}
        breadcrumb={[{ name: "Contact", path: "/contact" }]}
      />

      <section className="section">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <h2 className="text-2xl font-extrabold">Get in touch</h2>
            <p className="mt-2 mb-6 text-slate-text">We supply businesses across Hyderabad, Telangana.</p>
            <ContactDetails />
          </Reveal>
          <Reveal className="lg:col-span-8" delay={0.1}>
            <h2 className="text-2xl font-extrabold">Send an enquiry</h2>
            <p className="mt-2 mb-6 text-slate-text">Fields marked * are required.</p>
            <ContactForm />
          </Reveal>
        </div>
      </section>

      <section className="pb-20 sm:pb-24">
        <div className="container-page">
          <ol className="grid gap-4 md:grid-cols-3">
            {steps.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="flex gap-4 rounded-2xl bg-mist p-6">
                <span className="relative grid size-12 shrink-0 place-items-center rounded-xl bg-white text-navy shadow-card">
                  <Icon className="size-5" aria-hidden="true" />
                  <span className="absolute -top-1.5 -right-1.5 grid size-5 place-items-center rounded-full bg-brand-red text-[0.65rem] font-bold text-white">
                    {i + 1}
                  </span>
                </span>
                <div>
                  <h3 className="font-bold">{title}</h3>
                  <p className="text-sm text-slate-text">{text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-10">
            <MapEmbed />
          </div>
        </div>
      </section>
    </>
  );
}

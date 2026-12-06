import { ContactDetails } from "@/components/contact/ContactDetails";
import { ContactForm } from "@/components/contact/ContactForm";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ContactSection() {
  return (
    <section id="enquiry" className="section bg-white" aria-labelledby="contact-heading">
      <div className="container-page">
        <SectionHeading
          eyebrow="Contact & enquiry"
          title={<span id="contact-heading">Tell us what your project needs</span>}
          description="Send your requirement and our team will get back with availability and pricing. For the quickest response, message us on WhatsApp."
        />
        <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-4">
            <ContactDetails />
          </Reveal>
          <Reveal className="lg:col-span-8" delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

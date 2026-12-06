import { MessageSquareQuote, Quote } from "lucide-react";
import { testimonials } from "@/lib/content";
import { whatsappUrl } from "@/lib/whatsapp";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";

/**
 * Shows genuine client testimonials from src/lib/content.ts.
 * Until real testimonials are added, an honest invitation panel is shown instead —
 * no invented quotes, names or ratings.
 */
export function Testimonials() {
  return (
    <section className="section bg-mist" aria-labelledby="testimonials-heading">
      <div className="container-page">
        <SectionHeading
          eyebrow="Client feedback"
          title={<span id="testimonials-heading">What our partners say</span>}
        />

        {testimonials.length > 0 ? (
          <RevealGroup className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t) => (
              <RevealItem key={t.name}>
                <figure className="flex h-full flex-col rounded-3xl border border-line bg-white p-8 shadow-card">
                  <Quote className="size-8 text-brand-red" aria-hidden="true" />
                  <blockquote className="mt-5 flex-1 leading-relaxed text-charcoal">“{t.quote}”</blockquote>
                  <figcaption className="mt-6 border-t border-line pt-5">
                    <p className="font-bold text-navy">{t.name}</p>
                    <p className="text-sm text-slate-text">
                      {t.role}
                      {t.company ? `, ${t.company}` : ""}
                    </p>
                  </figcaption>
                </figure>
              </RevealItem>
            ))}
          </RevealGroup>
        ) : (
          <Reveal className="mx-auto mt-12 max-w-3xl">
            <div className="rounded-3xl border border-dashed border-navy/25 bg-white p-8 text-center sm:p-12">
              <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-navy-50 text-navy">
                <MessageSquareQuote className="size-7" aria-hidden="true" />
              </span>
              <h3 className="mt-6 text-xl font-bold">Testimonials coming soon</h3>
              <p className="mx-auto mt-3 max-w-xl leading-relaxed text-slate-text">
                We are collecting feedback from the builders, interior firms and paint units we work with. We only
                publish genuine reviews, shared with our clients&apos; permission.
              </p>
              <p className="mt-6 text-sm font-medium text-navy">Already working with us? We would value your feedback.</p>
              <div className="mt-4 flex justify-center">
                <ButtonLink
                  href={whatsappUrl("Hello Devi Hardware, I would like to share feedback about working with you.")}
                  external
                  variant="whatsapp"
                  size="sm"
                >
                  <WhatsAppIcon className="size-4" />
                  Share feedback on WhatsApp
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}

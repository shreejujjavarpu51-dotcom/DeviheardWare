import { Phone } from "lucide-react";
import { siteConfig, telHref } from "@/lib/site";
import { whatsappUrl } from "@/lib/whatsapp";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";

type Props = {
  title?: string;
  description?: string;
  message?: string;
};

export function CTABanner({
  title = "Planning a project? Let's talk supply.",
  description = "Share your requirement list and our team will confirm availability and pricing — on WhatsApp or a quick call.",
  message,
}: Props) {
  return (
    <section className="py-16 sm:py-20">
      <div className="container-page">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-navy via-navy-700 to-navy-900 px-7 py-12 shadow-card-hover sm:px-12 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:px-16 lg:py-16">
            <div className="grid-pattern absolute inset-0 opacity-40" aria-hidden="true" />
            <div className="absolute -right-24 -bottom-24 size-80 rounded-full bg-brand-red/25 blur-3xl" aria-hidden="true" />
            <div className="relative max-w-2xl">
              <h2 className="text-3xl leading-tight font-extrabold text-white sm:text-4xl">{title}</h2>
              <p className="mt-4 text-lg text-white/75">{description}</p>
            </div>
            <div className="relative mt-8 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:shrink-0">
              <ButtonLink href={whatsappUrl(message)} external variant="whatsapp" size="lg">
                <WhatsAppIcon className="size-5" />
                WhatsApp Enquiry
              </ButtonLink>
              <ButtonLink href={telHref} variant="white" size="lg" aria-label={`Call ${siteConfig.phone.display}`}>
                <Phone className="size-5" aria-hidden="true" />
                {siteConfig.phone.display}
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

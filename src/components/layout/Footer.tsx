import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { navLinks, siteConfig, telHref } from "@/lib/site";
import { productCategories } from "@/lib/products";
import { whatsappUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { Logo } from "./Logo";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-navy-950 text-white/70">
      <div className="grid-pattern pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-red via-brand-red to-navy-500" aria-hidden="true" />

      <div className="container-page relative grid grid-cols-2 gap-x-6 gap-y-8 py-10 lg:grid-cols-12 lg:py-12">
        <div className="col-span-2 lg:col-span-4">
          {/* Logo sits on a white plate so its black & red colours stay true on the dark footer */}
          <div className="inline-flex rounded-xl bg-white p-2 pr-4 shadow-card">
            <Logo height={44} imgClassName="h-10" />
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed">{siteConfig.description}</p>
          <p className="mt-3 font-display text-xs font-semibold tracking-wide text-white">{siteConfig.tagline}</p>
        </div>

        <nav className="lg:col-span-2" aria-label="Footer">
          <h2 className="font-display text-sm font-bold tracking-[0.14em] text-white uppercase">Company</h2>
          <ul className="mt-3 space-y-1.5 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition-colors hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h2 className="font-display text-sm font-bold tracking-[0.14em] text-white uppercase">Products</h2>
          <ul className="mt-3 space-y-1.5 text-sm">
            {productCategories.map((c) => (
              <li key={c.id}>
                <Link href={`/products?category=${c.id}`} className="transition-colors hover:text-white">
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-2 lg:col-span-3">
          <h2 className="font-display text-sm font-bold tracking-[0.14em] text-white uppercase">Contact</h2>
          <ul className="mt-3 space-y-2.5 text-sm">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-brand-red" aria-hidden="true" />
              <span>
                {siteConfig.legalName}
                <br />
                {siteConfig.location.city}, {siteConfig.location.region}, {siteConfig.location.country}
              </span>
            </li>
            <li>
              <a href={telHref} className="flex gap-3 transition-colors hover:text-white">
                <Phone className="mt-0.5 size-4 shrink-0 text-brand-red" aria-hidden="true" />
                {siteConfig.phone.display}
              </a>
            </li>
            <li>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex gap-3 transition-colors hover:text-white"
              >
                <WhatsAppIcon className="mt-0.5 size-4 shrink-0 text-whatsapp" />
                WhatsApp enquiry
                <ArrowUpRight className="mt-0.5 size-4" aria-hidden="true" />
              </a>
            </li>
            {siteConfig.email && (
              <li>
                <a href={`mailto:${siteConfig.email}`} className="flex gap-3 transition-colors hover:text-white">
                  <Mail className="mt-0.5 size-4 shrink-0 text-brand-red" aria-hidden="true" />
                  {siteConfig.email}
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="container-page flex flex-col gap-1 py-4 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.legalName}. All rights reserved.
          </p>
          <p className="text-white/50">Brand names are trademarks of their respective owners.</p>
        </div>
      </div>
    </footer>
  );
}

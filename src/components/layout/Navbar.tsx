"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Mail, MapPin, Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { navLinks, siteConfig, telHref } from "@/lib/site";
import { whatsappUrl } from "@/lib/whatsapp";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { Logo } from "./Logo";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Close the mobile menu on navigation
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll + close on Escape while the mobile menu is open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50">
      {/* Utility bar */}
      <div className="hidden bg-navy-900 text-white/80 xl:block">
        <div className="container-page flex h-10 items-center justify-between text-[0.8rem]">
          <p className="flex items-center gap-2">
            <MapPin className="size-3.5 text-brand-red" aria-hidden="true" />
            B2B supplier of construction &amp; interior materials — {siteConfig.location.city}, {siteConfig.location.region}
          </p>
          <div className="flex items-center gap-6">
            {siteConfig.email && (
              <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-2 transition-colors hover:text-white">
                <Mail className="size-3.5" aria-hidden="true" />
                {siteConfig.email}
              </a>
            )}
            <a href={telHref} className="flex items-center gap-2 transition-colors hover:text-white">
              <Phone className="size-3.5" aria-hidden="true" />
              {siteConfig.phone.display}
            </a>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 transition-colors hover:text-white"
            >
              <WhatsAppIcon className="size-3.5 text-whatsapp" />
              WhatsApp enquiry
            </a>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div
        className={cn(
          "border-b bg-white/95 backdrop-blur-md transition-shadow duration-300",
          scrolled ? "border-line shadow-[0_8px_30px_-12px_rgb(11_45_79/0.18)]" : "border-transparent",
        )}
      >
        <nav className="container-page flex h-[76px] items-center justify-between gap-6" aria-label="Main">
          <Logo priority height={56} imgClassName="h-11 sm:h-[54px]" />

          <ul className="hidden items-center gap-1 xl:flex">
            {navLinks.map((link) => {
              const active = isActive(pathname, link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "group relative px-3.5 py-2 text-[0.93rem] font-semibold transition-colors",
                      active ? "text-navy" : "text-slate-text hover:text-navy",
                    )}
                  >
                    {link.label}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-x-3.5 -bottom-0.5 h-0.5 origin-left rounded-full bg-brand-red transition-transform duration-300 ease-out",
                        active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                      )}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="hidden items-center gap-3 xl:flex">
            <ButtonLink href="/contact" size="sm" variant="primary">
              Get a Quote
            </ButtonLink>
          </div>

          <div className="flex items-center gap-2 xl:hidden">
            <a
              href={telHref}
              className="hidden size-11 place-items-center rounded-xl border border-line text-navy transition-colors hover:bg-navy-50 sm:grid"
              aria-label={`Call ${siteConfig.phone.display}`}
            >
              <Phone className="size-5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="grid size-11 place-items-center rounded-xl bg-navy text-white transition-colors hover:bg-navy-700"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="backdrop"
              className="fixed inset-0 top-[76px] z-40 bg-navy-950/40 backdrop-blur-[2px] xl:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              key="panel"
              id="mobile-menu"
              className="absolute inset-x-0 top-full z-50 max-h-[calc(100dvh-76px)] overflow-y-auto border-t border-line bg-white shadow-2xl xl:hidden"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              <ul className="container-page flex flex-col py-4">
                {navLinks.map((link, i) => {
                  const active = isActive(pathname, link.href);
                  return (
                    <motion.li
                      key={link.href}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.03 * i }}
                    >
                      <Link
                        href={link.href}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex items-center justify-between rounded-xl px-4 py-3.5 text-base font-semibold",
                          active ? "bg-navy-50 text-navy" : "text-charcoal hover:bg-mist",
                        )}
                      >
                        {link.label}
                        {active && <span className="size-2 rounded-full bg-brand-red" aria-hidden="true" />}
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
              <div className="container-page grid gap-3 border-t border-line pt-5 pb-8 sm:grid-cols-2">
                <ButtonLink href="/contact" variant="primary" className="w-full">
                  Get a Quote
                </ButtonLink>
                <ButtonLink href={whatsappUrl()} external variant="whatsapp" className="w-full">
                  <WhatsAppIcon className="size-5" />
                  WhatsApp Us
                </ButtonLink>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}

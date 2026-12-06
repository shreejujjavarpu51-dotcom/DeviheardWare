"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BadgeCheck, Truck } from "lucide-react";
import { useRef } from "react";
import { images } from "@/lib/images";
import { categoryGroups } from "@/lib/products";
import { ButtonLink } from "@/components/ui/Button";
import { SafeImage } from "@/components/ui/SafeImage";

const highlights = [
  { icon: BadgeCheck, text: "Trusted brands" },
  { icon: Truck, text: "Site delivery" },
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.05, reduce ? 1.05 : 1.15]);

  return (
    <section ref={ref} className="relative isolate overflow-hidden bg-navy-950">
      {/* Parallax background */}
      <motion.div className="absolute inset-0 -z-20" style={{ y, scale }}>
        <SafeImage
          src={images.hero.src}
          alt={images.hero.alt}
          sizes="100vw"
          priority
          label=""
        />
      </motion.div>
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950/95 via-navy/85 to-navy/40"
        aria-hidden="true"
      />
      <div className="grid-pattern absolute inset-0 -z-10 opacity-30" aria-hidden="true" />

      <div className="container-page flex flex-col justify-center py-14 sm:py-20">
        <div>
          <p className="hero-in eyebrow text-white/90" style={{ animationDelay: "0.15s" }}>
            Devi Hardware · B2B Supplier, Hyderabad
          </p>
          {/* Main heading kept for search engines and screen readers; not shown on screen */}
          <h1 className="sr-only">
            Building Strong Foundations. Delivering Trusted Solutions. Construction materials, electrical supplies,
            paints, pipes and interior solutions in Hyderabad.
          </h1>
          {/* Product categories */}
          <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4" aria-label="Product categories">
            {categoryGroups.map((cat, i) => (
              <li key={cat.title} className="hero-in" style={{ animationDelay: `${0.25 + i * 0.08}s` }}>
                <Link
                  href={cat.href}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_18px_40px_-18px_rgb(0_0_0/0.6)] ring-1 ring-white/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-18px_rgb(0_0_0/0.7)]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-mist">
                    <SafeImage
                      src={cat.image.src}
                      fallbackSrc={cat.fallback}
                      alt={cat.image.alt}
                      sizes="(min-width: 1024px) 25vw, 50vw"
                      className="transition-transform duration-700 ease-out group-hover:scale-105"
                      label={cat.title}
                    />
                    <span className="absolute top-2.5 left-2.5 rounded-full bg-navy px-2 py-0.5 text-[0.6rem] font-bold tracking-[0.14em] text-white uppercase sm:top-3 sm:left-3 sm:px-2.5 sm:text-[0.65rem]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="absolute top-2.5 right-2.5 grid size-8 place-items-center rounded-full bg-white text-navy shadow transition-all duration-300 group-hover:rotate-45 group-hover:bg-brand-red group-hover:text-white sm:top-3 sm:right-3">
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="flex flex-1 items-center p-3.5 sm:p-4">
                    <h2 className="font-display text-base font-extrabold text-navy sm:text-lg">{cat.title}</h2>
                  </div>
                </Link>
              </li>
            ))}
          </ul>

          <div className="hero-in mt-9 flex flex-col gap-3 sm:flex-row" style={{ animationDelay: "0.6s" }}>
            <ButtonLink href="/products" size="lg">
              Explore Products
              <ArrowRight className="size-5 transition-transform group-hover/btn:translate-x-1" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/contact" size="lg" variant="outline-light">
              Contact Us
            </ButtonLink>
          </div>
          <ul className="hero-in mt-8 flex flex-wrap gap-x-8 gap-y-3" style={{ animationDelay: "0.7s" }}>
            {highlights.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-2 text-sm font-medium text-white/85">
                <span className="grid size-8 place-items-center rounded-lg bg-white/10 ring-1 ring-white/15">
                  <Icon className="size-4 text-white" aria-hidden="true" />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom accent */}
      <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-brand-red via-brand-red/70 to-transparent" aria-hidden="true" />
    </section>
  );
}

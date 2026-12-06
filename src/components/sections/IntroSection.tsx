import { ArrowRight, CircleCheck } from "lucide-react";
import { productImages } from "@/lib/images";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SafeImage } from "@/components/ui/SafeImage";

const points = [
  "Pipes, electrical supplies, paints, putty and hardware under one roof",
  "Sourced through authorised dealer networks and trusted brands",
  "Dedicated to builders, interior firms, contractors and paint units",
  "Operating across Hyderabad, Telangana",
];

export function IntroSection() {
  return (
    <section className="section">
      <div className="container-page grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-mist shadow-card">
            <SafeImage src={productImages.projectSuppliesPhoto.src} alt={productImages.projectSuppliesPhoto.alt} sizes="(min-width: 1024px) 50vw, 100vw" />
          </div>
          <div className="absolute -right-3 -bottom-8 w-[52%] overflow-hidden rounded-2xl border-[6px] border-white bg-mist shadow-card-hover sm:-right-8">
            <div className="relative aspect-[4/3]">
              <SafeImage src={productImages.astralPipesPhoto.src} alt={productImages.astralPipesPhoto.alt} sizes="(min-width: 1024px) 25vw, 55vw" />
            </div>
          </div>
          <div className="absolute top-3 -left-3 rounded-xl bg-navy px-3.5 py-2.5 text-white shadow-card-hover sm:top-6 sm:-left-6 sm:rounded-2xl sm:px-5 sm:py-4">
            <p className="font-display text-xl font-extrabold sm:text-3xl">B2B</p>
            <p className="text-[0.6rem] font-medium tracking-wide text-white/70 uppercase sm:text-xs">Supply partner</p>
          </div>
        </Reveal>

        <div className="pt-6 lg:pt-0">
          <Reveal>
            <p className="eyebrow">Who we are</p>
            <h2 className="mt-4 text-3xl leading-[1.15] font-extrabold sm:text-4xl lg:text-[2.75rem]">
              A reliable, quality-focused supply partner for Hyderabad&apos;s projects
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-slate-text">
              Devi Hardware supplies construction and interior materials to businesses — not just walk-in
              customers. We bring trusted brands, organised inventory and dependable delivery together so project
              teams can spend less time chasing materials and more time building.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="mt-8 space-y-4">
              {points.map((p) => (
                <li key={p} className="flex gap-3">
                  <CircleCheck className="mt-0.5 size-5 shrink-0 text-success" aria-hidden="true" />
                  <span className="text-charcoal">{p}</span>
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <ButtonLink href="/about" variant="navy">
                About Devi Hardware
                <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-1" aria-hidden="true" />
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

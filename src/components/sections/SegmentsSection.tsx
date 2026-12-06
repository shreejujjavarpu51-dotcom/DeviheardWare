import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { segments } from "@/lib/content";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";

/** Customer-segment cards (icon, title, summary, link) — compact, without image banners. */
export function SegmentsSection() {
  return (
    <section className="section bg-mist" aria-label="Business segments">
      <div className="container-page">
        <RevealGroup className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {segments.map((seg) => {
            const Icon = seg.icon;
            return (
              <RevealItem key={seg.slug}>
                <Link
                  href={`/industries#${seg.slug}`}
                  className="group flex h-full flex-col rounded-3xl border border-line bg-white p-7 shadow-card transition-all duration-500 hover:-translate-y-1.5 hover:shadow-card-hover"
                >
                  <span className="grid size-14 place-items-center rounded-2xl bg-navy text-white shadow-card transition-colors duration-300 group-hover:bg-brand-red">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-xl font-bold">{seg.title}</h3>
                  <p className="mt-3 flex-1 leading-relaxed text-slate-text">{seg.summary}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-navy">
                    How we support you
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}

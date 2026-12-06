import { whyChooseUs } from "@/lib/content";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function WhyChooseUs() {
  return (
    <section className="section relative overflow-hidden bg-navy text-white" aria-labelledby="why-heading">
      <div className="grid-pattern pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-40 -right-40 size-[520px] rounded-full bg-brand-red/20 blur-3xl"
        aria-hidden="true"
      />
      <div className="container-page relative">
        <SectionHeading
          tone="light"
          eyebrow="Why Devi Hardware"
          title={<span id="why-heading">Why businesses choose us as their supply partner</span>}
          description="We focus on what matters to project teams: genuine material, the right brands, and supply you can plan around."
        />

        <RevealGroup className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {whyChooseUs.map(({ icon: Icon, title, text }) => (
            <RevealItem key={title}>
              <div className="group h-full rounded-2xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.08]">
                <span className="grid size-13 place-items-center rounded-xl bg-brand-red text-white shadow-[0_10px_24px_-10px_rgb(237_28_36/0.9)] transition-transform duration-300 group-hover:scale-110">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <h3 className="mt-6 text-xl font-bold text-white">{title}</h3>
                <p className="mt-3 leading-relaxed text-white/70">{text}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}

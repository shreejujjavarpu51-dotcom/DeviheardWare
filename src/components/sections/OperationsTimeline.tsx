import { operationsSteps } from "@/lib/content";
import { GrowLine, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

/**
 * Six-step workflow. Desktop: horizontal timeline with an animated progress line.
 * Mobile/tablet: vertical timeline.
 */
export function OperationsTimeline({ tone = "light" }: { tone?: "light" | "white" }) {
  return (
    <div className={cn("relative", tone === "white" && "text-charcoal")}>
      {/* Desktop connector line */}
      <div className="absolute top-8 right-[8%] left-[8%] hidden h-0.5 bg-line lg:block" aria-hidden="true">
        <GrowLine className="h-full bg-gradient-to-r from-brand-red to-navy" />
      </div>

      <RevealGroup as="ol" className="relative grid gap-0 lg:grid-cols-6 lg:gap-5">
        {operationsSteps.map(({ icon: Icon, title, text }, i) => (
          <RevealItem
            as="li"
            key={title}
            className="relative flex gap-5 pb-10 last:pb-0 lg:flex-col lg:items-center lg:pb-0 lg:text-center"
          >
            {/* Mobile vertical line */}
            {i < operationsSteps.length - 1 && (
              <span className="absolute top-16 bottom-0 left-8 w-0.5 -translate-x-1/2 bg-line lg:hidden" aria-hidden="true" />
            )}
            <span className="relative z-10 grid size-16 shrink-0 place-items-center rounded-2xl border border-line bg-white text-navy shadow-card transition-colors duration-300 hover:bg-navy hover:text-white">
              <Icon className="size-7" aria-hidden="true" />
              <span className="absolute -top-2 -right-2 grid size-6 place-items-center rounded-full bg-brand-red text-[0.7rem] font-bold text-white">
                {i + 1}
              </span>
            </span>
            <div className="pt-2 lg:pt-6">
              <h3 className="text-lg font-bold text-navy">{title}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-slate-text">{text}</p>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </div>
  );
}

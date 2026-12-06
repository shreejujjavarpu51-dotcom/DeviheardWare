import { Mail, Phone } from "lucide-react";
import { siteConfig, telHref } from "@/lib/site";

export function ContactDetails() {
  const items = [
    {
      icon: Phone,
      label: "Phone",
      value: siteConfig.phone.display,
      sub: "Tap to call",
      href: telHref,
    },
  ];

  return (
    <div className="space-y-4">
      {items.map(({ icon: Icon, label, value, sub, href }) => {
        const content = (
          <>
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-navy text-white transition-colors group-hover:bg-brand-red">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-xs font-semibold tracking-[0.14em] text-slate-text uppercase">{label}</span>
              <span className="mt-1 block font-display text-lg font-bold text-navy">{value}</span>
              <span className="block text-sm text-slate-text">{sub}</span>
            </span>
          </>
        );
        return href ? (
          <a
            key={label}
            href={href}
            className="group flex gap-4 rounded-2xl border border-line bg-white p-5 shadow-card transition-all hover:-translate-y-0.5 hover:border-navy/20"
          >
            {content}
          </a>
        ) : (
          <div key={label} className="group flex gap-4 rounded-2xl border border-line bg-white p-5 shadow-card">
            {content}
          </div>
        );
      })}

      {siteConfig.email && (
        <a
          href={`mailto:${siteConfig.email}`}
          className="group flex gap-4 rounded-2xl border border-line bg-white p-5 shadow-card transition-all hover:-translate-y-0.5"
        >
          <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-navy text-white group-hover:bg-brand-red">
            <Mail className="size-5" aria-hidden="true" />
          </span>
          <span>
            <span className="block text-xs font-semibold tracking-[0.14em] text-slate-text uppercase">Email</span>
            <span className="mt-1 block font-display text-lg font-bold break-words text-navy">
              {siteConfig.email.split("@")[0]}
              <wbr />@{siteConfig.email.split("@")[1]}
            </span>
          </span>
        </a>
      )}

    </div>
  );
}

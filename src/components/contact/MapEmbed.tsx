import { ExternalLink, MapPin } from "lucide-react";
import { siteConfig } from "@/lib/site";

/**
 * Shows the Google Map once NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL is set for the
 * confirmed business address. Until then, a clearly labelled placeholder is shown.
 */
export function MapEmbed() {
  if (siteConfig.mapsEmbedUrl) {
    return (
      <div className="overflow-hidden rounded-3xl border border-line shadow-card">
        <iframe
          src={siteConfig.mapsEmbedUrl}
          title={`${siteConfig.name} location on Google Maps`}
          className="h-[380px] w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <div className="relative grid h-[380px] place-items-center overflow-hidden rounded-3xl border border-dashed border-navy/25 bg-navy-50">
      <div className="grid-pattern-light absolute inset-0" aria-hidden="true" />
      {/* Stylised map lines */}
      <svg className="absolute inset-0 h-full w-full text-navy/10" aria-hidden="true">
        <path d="M0 260 C 180 220, 260 320, 460 250 S 760 160, 1200 220" stroke="currentColor" strokeWidth="18" fill="none" />
        <path d="M120 0 C 160 140, 120 260, 220 400" stroke="currentColor" strokeWidth="10" fill="none" />
        <path d="M700 0 C 640 160, 760 260, 690 420" stroke="currentColor" strokeWidth="10" fill="none" />
      </svg>
      <div className="relative max-w-sm px-6 text-center">
        <span className="mx-auto grid size-14 place-items-center rounded-full bg-brand-red text-white shadow-lg">
          <MapPin className="size-7" aria-hidden="true" />
        </span>
        <p className="mt-4 inline-block rounded-full bg-white px-3 py-1 text-xs font-bold tracking-wider text-navy uppercase shadow-sm">
          Map placeholder
        </p>
        <h3 className="mt-3 text-xl font-bold">
          {siteConfig.location.city}, {siteConfig.location.region}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-text">
          The exact location map will appear here once the business address is confirmed.
        </p>
        <a
          href={siteConfig.mapsSearchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-navy underline decoration-brand-red decoration-2 underline-offset-4 hover:text-brand-red"
        >
          Open Hyderabad in Google Maps
          <ExternalLink className="size-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

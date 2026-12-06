import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import type { SiteImage } from "@/lib/images";
import { SafeImage } from "@/components/ui/SafeImage";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";

type Props = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  image: SiteImage;
  breadcrumb: { name: string; path: string }[];
  children?: ReactNode;
};

/** Banner used at the top of inner pages, with breadcrumb navigation + structured data. */
export function PageHero({ eyebrow, title, description, image, breadcrumb, children }: Props) {
  const crumbs = [{ name: "Home", path: "/" }, ...breadcrumb];
  return (
    <section className="relative isolate overflow-hidden bg-navy-950">
      <div className="absolute inset-0 -z-20">
        <SafeImage src={image.src} alt="" sizes="100vw" priority label={eyebrow} className="scale-105" />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950/95 via-navy/90 to-navy/55" aria-hidden="true" />
      <div className="grid-pattern absolute inset-0 -z-10 opacity-30" aria-hidden="true" />

      <div className="container-page py-20 sm:py-24 lg:py-28">
        <nav aria-label="Breadcrumb" className="hero-in">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/65">
            {crumbs.map((c, i) => (
              <li key={c.path} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight className="size-3.5" aria-hidden="true" />}
                {i < crumbs.length - 1 ? (
                  <Link href={c.path} className="transition-colors hover:text-white">
                    {c.name}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-white">
                    {c.name}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <p className="hero-in eyebrow mt-8 text-white/90" style={{ animationDelay: "0.1s" }}>
          {eyebrow}
        </p>
        <h1
          className="hero-in mt-4 max-w-4xl text-4xl leading-[1.1] font-extrabold text-white sm:text-5xl lg:text-[3.5rem]"
          style={{ animationDelay: "0.2s" }}
        >
          {title}
        </h1>
        {description && (
          <p
            className="hero-in mt-6 max-w-2xl text-lg leading-relaxed text-white/80"
            style={{ animationDelay: "0.3s" }}
          >
            {description}
          </p>
        )}
        {children && (
          <div className="hero-in mt-9" style={{ animationDelay: "0.4s" }}>
            {children}
          </div>
        )}
      </div>
      <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-brand-red via-brand-red/70 to-transparent" aria-hidden="true" />
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
    </section>
  );
}

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { categoryLabel, type Product } from "@/lib/products";
import { productWhatsappUrl } from "@/lib/whatsapp";
import { SafeImage } from "@/components/ui/SafeImage";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-card transition-all duration-500 hover:-translate-y-1.5 hover:shadow-card-hover">
      <Link href={`/products/${product.slug}`} className="relative block aspect-[4/3] overflow-hidden" tabIndex={-1} aria-hidden="true">
        <SafeImage
          src={product.image.src}
          fallbackSrc={product.fallback}
          alt=""
          sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="transition-transform duration-700 ease-out group-hover:scale-110"
          label={product.name}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <span className="absolute top-4 left-4 rounded-full bg-white/95 px-3 py-1 text-xs font-bold tracking-wide text-navy shadow-sm backdrop-blur">
          {categoryLabel(product.category)}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold">
          <Link href={`/products/${product.slug}`} className="transition-colors hover:text-brand-red">
            {product.name}
          </Link>
        </h3>
        <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-slate-text">{product.description}</p>

        <div className="mt-6 grid grid-cols-2 gap-2.5">
          <Link
            href={`/products/${product.slug}`}
            className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl border border-navy/15 text-sm font-semibold text-navy transition-colors hover:border-navy hover:bg-navy-50"
            aria-label={`View details of ${product.name}`}
          >
            View Details
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
          <a
            href={productWhatsappUrl(product.enquiryName)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl bg-whatsapp text-sm font-semibold text-white transition-colors hover:bg-whatsapp-dark"
            aria-label={`Enquire about ${product.name} on WhatsApp`}
          >
            <WhatsAppIcon className="size-4" />
            Enquire
          </a>
        </div>
      </div>
    </article>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CircleCheck, ClipboardList, Phone } from "lucide-react";
import { categoryLabel, getProduct, products, type ProductCategory } from "@/lib/products";
import { images, type SiteImage } from "@/lib/images";
import { pageMetadata } from "@/lib/seo";
import { siteConfig, telHref } from "@/lib/site";
import { productWhatsappUrl } from "@/lib/whatsapp";
import { PageHero } from "@/components/sections/PageHero";
import { ProductCard } from "@/components/products/ProductCard";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { SafeImage } from "@/components/ui/SafeImage";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return products.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return pageMetadata({
    title: `${product.name} Supplier in Hyderabad`,
    description: `${product.description} Enquire with Devi Hardware for availability and pricing in Hyderabad.`,
    path: `/products/${product.slug}`,
    keywords: [`${product.name} Hyderabad`, `${product.brand || product.name} supplier Hyderabad`],
  });
}

/** Banner photo per category (the product image itself is shown in the page body). */
const categoryBanner: Record<ProductCategory, SiteImage> = {
  pipes: images.pipes,
  electrical: images.mcb,
  paints: images.paintRoller,
  putty: images.wallFinish,
  hardware: images.hardwareTools,
};

const enquiryChecklist = [
  "Product, brand preference and sizes / variants",
  "Quantities required",
  "Delivery location (site address or area in Hyderabad)",
  "When you need the material on site",
];

export default async function ProductDetailPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = products.filter((p) => p.category === product.category && p.slug !== product.slug);
  const more = related.length ? related : products.filter((p) => p.slug !== product.slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={categoryLabel(product.category)}
        title={product.name}
        description={product.description}
        image={categoryBanner[product.category]}
        breadcrumb={[
          { name: "Products", path: "/products" },
          { name: product.name, path: `/products/${product.slug}` },
        ]}
      />

      <section className="section">
        <div className="container-page grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-card">
              <SafeImage src={product.image.src} fallbackSrc={product.fallback} alt={product.image.alt} sizes="(min-width: 1024px) 50vw, 100vw" label={product.name} />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <Link
              href={`/products?category=${product.category}`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-text hover:text-navy"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              All {categoryLabel(product.category)}
            </Link>
            <dl className="mt-6 flex flex-wrap gap-3">
              <div className="rounded-xl bg-navy-50 px-4 py-2">
                <dt className="text-[0.7rem] font-semibold tracking-wider text-slate-text uppercase">Category</dt>
                <dd className="font-semibold text-navy">{categoryLabel(product.category)}</dd>
              </div>
              {product.brand && (
                <div className="rounded-xl bg-navy-50 px-4 py-2">
                  <dt className="text-[0.7rem] font-semibold tracking-wider text-slate-text uppercase">Brand</dt>
                  <dd className="font-semibold text-navy">{product.brand}</dd>
                </div>
              )}
            </dl>
            <h2 className="mt-6 text-3xl font-extrabold">About this product</h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-text">{product.details}</p>

            <h3 className="mt-8 text-lg font-bold">Commonly supplied for</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {product.useCases.map((u) => (
                <li key={u} className="flex items-center gap-1.5 rounded-full border border-line px-3.5 py-1.5 text-sm text-charcoal">
                  <CircleCheck className="size-4 text-success" aria-hidden="true" />
                  {u}
                </li>
              ))}
            </ul>

            <div className="mt-8 rounded-2xl border border-line bg-mist p-6">
              <p className="flex items-center gap-2 font-bold text-navy">
                <ClipboardList className="size-5" aria-hidden="true" />
                For a quick quote, share:
              </p>
              <ul className="mt-3 space-y-2 text-[0.95rem] text-slate-text">
                {enquiryChecklist.map((c) => (
                  <li key={c} className="flex gap-2">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-red" aria-hidden="true" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={productWhatsappUrl(product.enquiryName)} external variant="whatsapp" size="lg">
                <WhatsAppIcon className="size-5" />
                Enquire on WhatsApp
              </ButtonLink>
              <ButtonLink href={telHref} variant="outline" size="lg">
                <Phone className="size-5" aria-hidden="true" />
                Call {siteConfig.phone.display}
              </ButtonLink>
            </div>
            <p className="mt-4 text-sm text-slate-text">
              Pricing and availability are confirmed per enquiry. No prices or stock levels are listed online.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="container-page">
          <h2 className="text-2xl font-extrabold sm:text-3xl">
            {related.length ? `More in ${categoryLabel(product.category)}` : "You may also need"}
          </h2>
          <RevealGroup className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {more.slice(0, 3).map((p) => (
              <RevealItem key={p.slug}>
                <ProductCard product={p} />
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

    </>
  );
}

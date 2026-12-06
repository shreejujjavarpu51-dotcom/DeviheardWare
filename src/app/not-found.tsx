import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="grid-pattern-light bg-mist">
      <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
        <p className="eyebrow">Error 404</p>
        <h1 className="mt-4 text-4xl font-extrabold sm:text-5xl">This page could not be found</h1>
        <p className="mt-4 max-w-md text-slate-text">
          The page may have moved. Explore our products or get in touch and we will help you find what you need.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/products">
            Explore Products <ArrowRight className="size-4" aria-hidden="true" />
          </ButtonLink>
          <ButtonLink href="/" variant="outline">
            Back to Home
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

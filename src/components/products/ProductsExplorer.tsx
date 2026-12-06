"use client";

import { AnimatePresence, motion } from "framer-motion";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo } from "react";
import { cn } from "@/lib/cn";
import { isProductCategory, productCategories, products, type ProductCategory } from "@/lib/products";
import { ProductCard } from "./ProductCard";

type Filter = "all" | ProductCategory;

/** Product grid with category filter tabs. The active filter is kept in the URL (?category=pipes). */
export function ProductsExplorer() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const raw = params.get("category");
  const active: Filter = isProductCategory(raw) ? raw : "all";

  const counts = useMemo(() => {
    const map = new Map<Filter, number>([["all", products.length]]);
    for (const c of productCategories) map.set(c.id, products.filter((p) => p.category === c.id).length);
    return map;
  }, []);

  const visible = active === "all" ? products : products.filter((p) => p.category === active);

  const select = (f: Filter) => {
    const next = new URLSearchParams(params.toString());
    if (f === "all") next.delete("category");
    else next.set("category", f);
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const filters: { id: Filter; label: string }[] = [{ id: "all", label: "All Products" }, ...productCategories];

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter products by category"
        className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {filters.map((f) => {
          const selected = active === f.id;
          return (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls="product-grid"
              onClick={() => select(f.id)}
              className={cn(
                "relative inline-flex h-11 shrink-0 items-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors",
                selected ? "text-white" : "border border-line bg-white text-navy hover:border-navy/30 hover:bg-navy-50",
              )}
            >
              {selected && (
                <motion.span
                  layoutId="product-filter-pill"
                  className="absolute inset-0 rounded-full bg-navy"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
              <span className="relative">{f.label}</span>
              <span
                className={cn(
                  "relative rounded-full px-2 py-0.5 text-[0.7rem] font-bold",
                  selected ? "bg-white/20 text-white" : "bg-navy-50 text-navy",
                )}
              >
                {counts.get(f.id)}
              </span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} products
      </p>

      <motion.div id="product-grid" role="tabpanel" layout className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {visible.map((p, i) => (
            <motion.div
              key={p.slug}
              layout
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.45, delay: Math.min(i * 0.05, 0.3), ease: [0.21, 0.47, 0.32, 0.98] }}
            >
              <ProductCard product={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "navy" | "outline" | "outline-light" | "white" | "whatsapp" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "group/btn relative inline-flex items-center justify-center gap-2 rounded-xl font-semibold whitespace-nowrap transition-all duration-300 ease-out select-none active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary:
    "bg-brand-red text-white shadow-[0_8px_20px_-8px_rgb(237_28_36/0.6)] hover:bg-brand-red-dark hover:shadow-[0_12px_28px_-8px_rgb(237_28_36/0.7)] hover:-translate-y-0.5",
  navy: "bg-navy text-white hover:bg-navy-700 hover:-translate-y-0.5 shadow-[0_8px_20px_-10px_rgb(11_45_79/0.7)]",
  outline: "border border-navy/20 bg-white text-navy hover:border-navy hover:bg-navy-50",
  "outline-light": "border border-white/35 text-white backdrop-blur-sm hover:border-white hover:bg-white/10",
  white: "bg-white text-navy hover:bg-navy-50 hover:-translate-y-0.5 shadow-[0_8px_24px_-12px_rgb(0_0_0/0.5)]",
  whatsapp:
    "bg-whatsapp text-white hover:bg-whatsapp-dark hover:-translate-y-0.5 shadow-[0_8px_20px_-10px_rgb(37_211_102/0.8)]",
  ghost: "text-navy hover:bg-navy-50",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-4 text-sm",
  md: "h-12 px-6 text-[0.95rem]",
  lg: "h-14 px-8 text-base",
};

export function buttonClasses(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}

type ButtonLinkProps = {
  href: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
  /** Opens in a new tab (WhatsApp, external sites). */
  external?: boolean;
} & Omit<ComponentPropsWithoutRef<"a">, "href" | "className" | "children">;

export function ButtonLink({ href, variant, size, className, children, external, ...rest }: ButtonLinkProps) {
  const classes = buttonClasses(variant, size, className);
  const isNonRoute = external || /^(https?:|tel:|mailto:)/.test(href);
  if (isNonRoute) {
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...rest}>
      {children}
    </Link>
  );
}

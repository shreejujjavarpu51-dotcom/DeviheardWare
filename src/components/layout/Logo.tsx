import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { siteConfig } from "@/lib/site";

/** Logo intrinsic size (transparent PNG/WebP, 480 × 509) — aspect ratio is always preserved. */
export const LOGO_WIDTH = 480;
export const LOGO_HEIGHT = 509;

type Props = {
  className?: string;
  /** Intrinsic height hint in px (used for the srcset); width follows the original aspect ratio. */
  height?: number;
  /** Tailwind height classes for the mark, e.g. "h-11 sm:h-14". Width is always auto. */
  imgClassName?: string;
  withText?: boolean;
  textTone?: "dark" | "light";
  priority?: boolean;
};

export function Logo({ className, height = 56, imgClassName = "h-[52px]", withText = true, textTone = "dark", priority }: Props) {
  const width = Math.round((height * LOGO_WIDTH) / LOGO_HEIGHT);
  return (
    <Link href="/" className={cn("group inline-flex items-center gap-2.5 sm:gap-3", className)} aria-label={`${siteConfig.name} — home`}>
      <Image
        src="/images/logo.webp"
        alt={`${siteConfig.name} logo`}
        width={width}
        height={height}
        priority={priority}
        className={cn("w-auto shrink-0 transition-transform duration-300 group-hover:scale-[1.03]", imgClassName)}
      />
      {withText && (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              "font-display text-[0.86rem] font-extrabold tracking-wide sm:text-[1.05rem]",
              textTone === "dark" ? "text-navy" : "text-white",
            )}
          >
            DEVI <span className="text-brand-red">HARDWARE</span>
          </span>
          <span
            className={cn(
              "mt-1 text-[0.56rem] font-semibold tracking-[0.12em] uppercase sm:text-[0.66rem] sm:tracking-[0.16em]",
              textTone === "dark" ? "text-slate-text" : "text-white/60",
            )}
          >
            B2B Construction &amp; Interior Supplies
          </span>
        </span>
      )}
    </Link>
  );
}

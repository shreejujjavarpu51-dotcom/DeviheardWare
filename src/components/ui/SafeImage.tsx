"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/cn";

type Props = {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
  /** Accessible label for the fallback panel (defaults to alt). */
  label?: string;
  /** Backup image (e.g. a local product image) tried before the navy fallback panel. */
  fallbackSrc?: string;
};

/**
 * Responsive, lazy-loaded photo that fills its (relatively positioned) parent.
 * If the photo ever fails to load, a branded navy panel is shown instead of a broken image.
 */
export function SafeImage({ src, alt, sizes, className, priority, label, fallbackSrc }: Props) {
  // 0 = main photo, 1 = backup image, 2 = designed panel
  const [stage, setStage] = useState(0);
  const current = stage === 0 ? src : fallbackSrc;

  if (stage === 2 || !current) {
    return (
      <div
        role="img"
        aria-label={label || alt}
        className="absolute inset-0 grid place-items-center overflow-hidden bg-gradient-to-br from-navy via-navy-700 to-navy-900"
      >
        <div className="grid-pattern absolute inset-0 opacity-60" />
      </div>
    );
  }

  return (
    <Image
      key={current}
      src={current}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={cn("object-cover", className)}
      onError={() => setStage((v) => (v === 0 && fallbackSrc ? 1 : 2))}
    />
  );
}

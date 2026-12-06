"use client";

type LoaderArgs = { src: string; width: number; quality?: number };

/**
 * Custom next/image loader.
 * - Pexels photos: requests a compressed image at exactly the rendered width,
 *   so phones never download desktop-sized photos.
 * - Local files (logo etc.) are returned as-is (a width hint is appended so
 *   the responsive srcset stays valid).
 */
export default function imageLoader({ src, width, quality }: LoaderArgs): string {
  if (src.startsWith("https://images.pexels.com/")) {
    const url = new URL(src);
    url.searchParams.set("auto", "compress");
    url.searchParams.set("cs", "tinysrgb");
    url.searchParams.set("w", String(width));
    if (quality) url.searchParams.set("q", String(quality));
    return url.toString();
  }
  return `${src}${src.includes("?") ? "&" : "?"}w=${width}`;
}

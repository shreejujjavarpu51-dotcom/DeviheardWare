"use client";

import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { SiteImage } from "@/lib/images";
import { SafeImage } from "@/components/ui/SafeImage";

type Slide = { title: string; caption: string; image: SiteImage; fallback?: string };

/** Pixels per second for the continuous auto-scroll. */
const SPEED = 42;

/**
 * Infinite, continuously scrolling image carousel.
 * - The slide set is rendered twice and the offset wraps by exactly one set width → no visible jump.
 * - Pauses on hover / keyboard focus, supports arrows, mouse drag and touch swipe.
 * - Respects "reduce motion" (auto-scroll off; arrows and swipe still work).
 */
export function ImageCarousel({ slides, label }: { slides: Slide[]; label: string }) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const firstSetRef = useRef<HTMLDivElement>(null);
  const secondSetRef = useRef<HTMLDivElement>(null);

  const offset = useRef(0);
  const target = useRef<number | null>(null);
  const hovering = useRef(false);
  const drag = useRef<{ active: boolean; lastX: number; moved: number }>({ active: false, lastX: 0, moved: 0 });
  const [userPaused, setUserPaused] = useState(false);
  const userPausedRef = useRef(false);
  const reduceMotion = useRef(false);

  useEffect(() => {
    userPausedRef.current = userPaused;
  }, [userPaused]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduceMotion.current = mq.matches;
    const onChange = () => (reduceMotion.current = mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    let raf = 0;
    let last = 0;

    const step = (time: number) => {
      const dt = last ? Math.min((time - last) / 1000, 0.05) : 0;
      last = time;
      // Distance between the start of set A and set B (= set width + gap)
      const setWidth =
        firstSetRef.current && secondSetRef.current
          ? secondSetRef.current.offsetLeft - firstSetRef.current.offsetLeft
          : 0;

      if (target.current !== null) {
        // Ease toward the arrow target
        const diff = target.current - offset.current;
        offset.current += diff * Math.min(1, dt * 9);
        if (Math.abs(diff) < 0.5) {
          offset.current = target.current;
          target.current = null;
        }
      } else if (
        !hovering.current &&
        !drag.current.active &&
        !userPausedRef.current &&
        !reduceMotion.current &&
        document.visibilityState === "visible"
      ) {
        offset.current += SPEED * dt;
      }

      // Seamless wrap: shift by exactly one set width in either direction
      if (setWidth > 0) {
        if (offset.current >= setWidth) {
          offset.current -= setWidth;
          if (target.current !== null) target.current -= setWidth;
        } else if (offset.current < 0) {
          offset.current += setWidth;
          if (target.current !== null) target.current += setWidth;
        }
      }

      if (trackRef.current) trackRef.current.style.transform = `translate3d(${-offset.current}px,0,0)`;
      raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);

  const slideStep = useCallback(() => {
    const first = firstSetRef.current?.firstElementChild as HTMLElement | null;
    if (!first) return 320;
    const gap = parseFloat(getComputedStyle(firstSetRef.current as HTMLElement).columnGap || "0") || 0;
    return first.offsetWidth + gap;
  }, []);

  const go = (dir: 1 | -1) => {
    const base = target.current ?? offset.current;
    target.current = base + dir * slideStep();
  };

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    drag.current = { active: true, lastX: e.clientX, moved: 0 };
    target.current = null;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!drag.current.active) return;
    const dx = e.clientX - drag.current.lastX;
    drag.current.lastX = e.clientX;
    drag.current.moved += Math.abs(dx);
    offset.current -= dx;
  };
  const endDrag = (e: React.PointerEvent) => {
    if (!drag.current.active) return;
    drag.current.active = false;
    (e.currentTarget as HTMLElement).releasePointerCapture?.(e.pointerId);
  };

  const renderSet = (hidden: boolean) =>
    slides.map((slide, i) => (
      <figure
        key={`${hidden ? "b" : "a"}-${slide.title}`}
        className="relative h-[340px] w-[260px] shrink-0 overflow-hidden rounded-3xl bg-navy-900 shadow-card sm:h-[400px] sm:w-[320px] lg:h-[440px] lg:w-[360px]"
        aria-hidden={hidden || undefined}
        role={hidden ? undefined : "group"}
        aria-roledescription={hidden ? undefined : "slide"}
        aria-label={hidden ? undefined : `${i + 1} of ${slides.length}: ${slide.title}`}
      >
        <SafeImage
          src={slide.image.src}
          fallbackSrc={slide.fallback}
          alt={hidden ? "" : slide.image.alt}
          sizes="(min-width: 1024px) 360px, (min-width: 640px) 320px, 260px"
          label={slide.title}
          className="pointer-events-none select-none"
        />
        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/95 via-navy-950/60 to-transparent p-6 pt-20">
          <p className="text-xs font-semibold tracking-[0.16em] text-white/65 uppercase">{slide.caption}</p>
          <p className="mt-1 font-display text-xl font-bold text-white">{slide.title}</p>
        </figcaption>
      </figure>
    ));

  return (
    <div
      className="relative"
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => (hovering.current = true)}
      onMouseLeave={() => (hovering.current = false)}
      onFocusCapture={() => (hovering.current = true)}
      onBlurCapture={() => (hovering.current = false)}
    >
      <div
        ref={viewportRef}
        className="cursor-grab touch-pan-y overflow-hidden active:cursor-grabbing"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onDragStart={(e) => e.preventDefault()}
      >
        <div ref={trackRef} className="flex w-max gap-5 will-change-transform">
          <div ref={firstSetRef} className="flex gap-5">
            {renderSet(false)}
          </div>
          <div ref={secondSetRef} className="flex gap-5" aria-hidden="true">
            {renderSet(true)}
          </div>
        </div>
      </div>

      <div className="container-page mt-8 flex items-center justify-end gap-3">
        <button
          type="button"
          onClick={() => setUserPaused((p) => !p)}
          className="grid size-12 place-items-center rounded-full border border-line bg-white text-navy transition-colors hover:border-navy hover:bg-navy-50"
          aria-label={userPaused ? "Resume auto-scroll" : "Pause auto-scroll"}
          aria-pressed={userPaused}
        >
          {userPaused ? <Play className="size-4" aria-hidden="true" /> : <Pause className="size-4" aria-hidden="true" />}
        </button>
        <button
          type="button"
          onClick={() => go(-1)}
          className="grid size-12 place-items-center rounded-full border border-line bg-white text-navy transition-colors hover:border-navy hover:bg-navy-50"
          aria-label="Previous slide"
        >
          <ChevronLeft className="size-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          className="grid size-12 place-items-center rounded-full bg-navy text-white transition-colors hover:bg-brand-red"
          aria-label="Next slide"
        >
          <ChevronRight className="size-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

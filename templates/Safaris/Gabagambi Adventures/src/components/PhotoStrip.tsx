"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

export type StripPhoto = { src: string; alt: string };

/**
 * A horizontal strip of thumbnails that opens into a full-screen carousel.
 * Keyboard (← → Esc), swipe, and backdrop-click all close or advance it.
 */
export default function PhotoStrip({
  photos,
  label,
}: {
  photos: readonly StripPhoto[];
  label: string;
}) {
  const [index, setIndex] = useState<number | null>(null);
  const open = index !== null;
  const touchX = useRef<number | null>(null);

  const close = useCallback(() => setIndex(null), []);
  const step = useCallback(
    (d: number) => setIndex((i) => (i === null ? i : (i + d + photos.length) % photos.length)),
    [photos.length],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, close, step]);

  const current = index === null ? null : photos[index];

  return (
    <>
      <ul className="no-bar mt-4 flex w-full max-w-full min-w-0 snap-x snap-mandatory gap-2 overflow-x-auto overscroll-x-contain [touch-action:pan-x] [-webkit-overflow-scrolling:touch]">
        {photos.map((ph, i) => (
          <li key={ph.src} className="shrink-0 snap-start">
            <button
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`${label} — open photo ${i + 1} of ${photos.length}`}
              className="group relative block h-20 w-28 overflow-hidden rounded-lg ring-offset-2 ring-offset-forest focus-visible:ring-2 focus-visible:ring-gold"
            >
              <Image
                src={ph.src}
                alt={ph.alt}
                fill
                sizes="112px"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <span className="absolute inset-0 bg-night/0 transition-colors duration-300 group-hover:bg-night/25" />
            </button>
          </li>
        ))}
      </ul>

      {open && current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${label} photographs`}
          onClick={close}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 45) step(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
          className="fixed inset-0 z-[60] flex flex-col bg-night/95 backdrop-blur-sm"
        >
          <div className="flex items-center justify-between px-5 py-4 text-bone/70 md:px-8">
            <p className="text-[0.7rem] tracking-[0.2em] uppercase">
              {label} · {index + 1} / {photos.length}
            </p>
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-bone/20 transition-colors hover:border-bone/60 hover:text-bone"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden>
                <path
                  d="M5 5l14 14M19 5L5 19"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          <div className="relative flex-1" onClick={(e) => e.stopPropagation()}>
            <Image
              key={current.src}
              src={current.src}
              alt={current.alt}
              fill
              sizes="100vw"
              className="animate-[fadeIn_.4s_ease] object-contain px-4 pb-2"
            />

            {photos.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Previous photo"
                  className="absolute top-1/2 left-2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-night/70 text-bone transition-colors hover:bg-night md:left-6"
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
                    <path
                      d="M15 5l-7 7 7 7"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Next photo"
                  className="absolute top-1/2 right-2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-night/70 text-bone transition-colors hover:bg-night md:right-6"
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
                    <path
                      d="M9 5l7 7-7 7"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </>
            )}
          </div>

          <div className="px-5 pb-6 md:px-8" onClick={(e) => e.stopPropagation()}>
            <p className="mx-auto max-w-2xl text-center text-sm text-bone/60">{current.alt}</p>
            <ul className="no-bar mt-4 flex justify-start gap-2 overflow-x-auto md:justify-center">
              {photos.map((ph, i) => (
                <li key={ph.src} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={`Go to photo ${i + 1}`}
                    className={`relative block h-12 w-16 overflow-hidden rounded transition-opacity ${
                      i === index ? "opacity-100 ring-2 ring-gold" : "opacity-45 hover:opacity-80"
                    }`}
                  >
                    <Image src={ph.src} alt="" fill sizes="64px" className="object-cover" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}

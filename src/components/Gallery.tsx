"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { wedding } from "@/data/wedding";

export default function Gallery() {
  const photos = wedding.gallery;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [lightbox, setLightbox] = useState<number | null>(null);

  useEffect(() => {
    if (paused || lightbox !== null) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % photos.length);
    }, 3800);
    return () => window.clearInterval(timer);
  }, [paused, lightbox, photos.length]);

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightbox(null);
      if (event.key === "ArrowRight") setLightbox((current) => (current === null ? 0 : (current + 1) % photos.length));
      if (event.key === "ArrowLeft") setLightbox((current) => (current === null ? 0 : (current - 1 + photos.length) % photos.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, photos.length]);

  const step = (direction: number) => {
    setIndex((current) => (current + direction + photos.length) % photos.length);
  };

  return (
    <section className="relative px-4 pb-6 pt-4 md:px-10" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <h2 className="text-center font-serif text-2xl font-semibold tracking-[0.22em] text-ink md:text-3xl">PHOTO GALLERY</h2>
      <p className="mt-3 text-center font-serif text-sm tracking-[0.2em] text-blue">
        {index + 1} / {photos.length}
      </p>

      <div className="relative mx-auto mt-4 h-[380px] max-w-3xl sm:h-[460px] md:h-[520px]">
        {photos.map((src, photoIndex) => {
          let offset = photoIndex - index;
          if (offset > photos.length / 2) offset -= photos.length;
          if (offset < -photos.length / 2) offset += photos.length;
          const abs = Math.abs(offset);
          if (abs > 2) return null;
          return (
            <button
              key={src}
              type="button"
              onClick={() => (offset === 0 ? setLightbox(photoIndex) : step(offset))}
              className="absolute left-1/2 top-1/2 w-[58%] max-w-[280px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[22px] shadow-[0_18px_40px_rgba(80,70,50,0.18)] transition duration-700 sm:w-[46%] sm:max-w-[320px]"
              style={{
                transform: `translate(-50%, -50%) translateX(${offset * 68}%) scale(${offset === 0 ? 1 : 0.84})`,
                zIndex: 10 - abs,
                opacity: 1 - abs * 0.28,
                filter: abs === 0 ? "none" : "saturate(0.7)",
              }}
              aria-label={offset === 0 ? `Open photo ${photoIndex + 1}` : `Show photo ${photoIndex + 1}`}
            >
              <span className="relative block aspect-[4/5] bg-cream-deep">
                <Image src={src} alt={`Wedding photo ${photoIndex + 1}`} fill sizes="(max-width: 768px) 60vw, 320px" className="object-cover" />
              </span>
            </button>
          );
        })}

        <button type="button" onClick={() => step(-1)} className="absolute left-1 top-1/2 z-20 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/80 text-ink shadow" aria-label="Previous photo">
          ‹
        </button>
        <button type="button" onClick={() => step(1)} className="absolute right-1 top-1/2 z-20 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/80 text-ink shadow" aria-label="Next photo">
          ›
        </button>
      </div>

      {lightbox !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4" role="dialog" aria-modal="true" aria-label="Photo lightbox">
          <button type="button" className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white/15 text-2xl text-white" onClick={() => setLightbox(null)} aria-label="Close lightbox">
            ×
          </button>
          <button type="button" className="absolute left-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-2xl text-white" onClick={() => setLightbox((current) => (current === null ? 0 : (current - 1 + photos.length) % photos.length))} aria-label="Previous image">
            ‹
          </button>
          <div className="relative h-[70vh] w-full max-w-3xl">
            <Image src={photos[lightbox]} alt={`Wedding photo ${lightbox + 1}`} fill sizes="90vw" className="object-contain" />
          </div>
          <button type="button" className="absolute right-3 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-2xl text-white" onClick={() => setLightbox((current) => (current === null ? 0 : (current + 1) % photos.length))} aria-label="Next image">
            ›
          </button>
          <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 px-4">
            {photos.map((src, photoIndex) => (
              <button key={src} type="button" onClick={() => setLightbox(photoIndex)} className={`relative h-12 w-9 overflow-hidden rounded ${photoIndex === lightbox ? "ring-2 ring-white" : "opacity-70"}`} aria-label={`View image ${photoIndex + 1}`}>
                <Image src={src} alt="" fill sizes="36px" className="object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

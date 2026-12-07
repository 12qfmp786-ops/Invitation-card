"use client";

import { useState } from "react";
import { wedding } from "@/data/wedding";

export default function GiftBox() {
  const [open, setOpen] = useState(false);

  return (
    <section className="px-6 pb-16 pt-8 text-center md:px-12">
      <h2 className="font-serif text-2xl font-semibold tracking-[0.22em] text-ink md:text-3xl">GIFT BOX</h2>
      <button type="button" onClick={() => setOpen(true)} className="group mx-auto mt-8 block" aria-label="Open gift box">
        <span className="relative mx-auto block h-48 w-44">
          <span className="absolute left-6 top-2 text-gold" style={{ animation: "twinkle 2.2s ease-in-out infinite" }}>✦</span>
          <span className="absolute right-4 top-8 text-blue" style={{ animation: "twinkle 2.8s ease-in-out infinite" }}>✦</span>
          <span className="absolute bottom-10 left-2 text-gold" style={{ animation: "twinkle 3s ease-in-out infinite" }}>✦</span>
          <span className="absolute bottom-6 right-2 text-blue" style={{ animation: "twinkle 2.4s ease-in-out infinite" }}>✦</span>
          <span
            className="absolute left-6 right-6 top-8 z-10 h-10 origin-top rounded-t-md bg-[#6e92ae] shadow"
            style={{ transform: open ? "translateY(-16px) rotateX(62deg)" : undefined, transition: "transform 0.6s ease" }}
          />
          <span className="absolute bottom-6 left-4 right-4 top-16 rounded-b-lg bg-[#567b98] shadow-lg">
            <span className="absolute inset-y-0 left-1/2 w-4 -translate-x-1/2 bg-gold/90" />
            <span className="absolute left-0 right-0 top-1/2 h-4 -translate-y-1/2 bg-gold/90" />
          </span>
        </span>
        <span className="font-serif text-lg text-ink-soft">{open ? "For you" : "Tap to open"}</span>
      </button>
      {open && (
        <p className="reveal mx-auto mt-4 max-w-md font-script text-3xl leading-snug text-ink md:text-4xl">{wedding.giftMessage}</p>
      )}
    </section>
  );
}

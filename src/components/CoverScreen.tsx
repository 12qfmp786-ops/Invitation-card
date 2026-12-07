"use client";

import { wedding } from "@/data/wedding";
import { formatLongDate, weddingDate } from "@/lib/dates";
import { CoverPalace, FloralField } from "./art";

export default function CoverScreen({ onOpen }: { onOpen: () => void }) {
  const date = weddingDate();
  const pretty = date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: wedding.timeZone,
  });

  return (
    <div className="relative flex min-h-svh items-center justify-center overflow-hidden bg-sky px-4 py-10">
      <FloralField />
      <div className="cover-in relative z-10 w-full max-w-[340px] sm:max-w-[380px]">
        <article className="relative overflow-hidden rounded-[28px] bg-cream shadow-[0_30px_70px_rgba(47,72,96,0.35)]">
          <CoverPalace />
          <div className="relative flex min-h-[560px] flex-col items-center px-8 pb-10 pt-8 text-center sm:min-h-[620px]">
            <button
              type="button"
              onClick={onOpen}
              className="heart-glow mt-2 grid h-16 w-16 place-items-center rounded-full bg-blue-deep text-white"
              aria-label="Open invitation"
            >
              <Heart />
            </button>

            <h1 className="mt-10 font-script text-[64px] leading-none text-ink sm:text-[72px]">
              {wedding.groom.first}
              <span className="mt-1 block font-serif text-3xl tracking-wide">&</span>
              <span className="-mt-1 block">{wedding.bride.first}</span>
            </h1>

            <div className="mt-6 flex items-center gap-3 text-gold" aria-hidden>
              <span className="h-px w-10 bg-current" />
              <Heart small />
              <span className="h-px w-10 bg-current" />
            </div>

            <p className="mt-5 font-serif text-xl tracking-wide text-ink">{pretty}</p>
            <p className="mt-3 font-serif text-2xl text-ink-soft">Cordially Invites</p>

            <button
              type="button"
              onClick={onOpen}
              className="mt-8 w-40 rounded-full bg-blue-deep px-6 py-3 font-serif text-lg tracking-wide text-white transition hover:bg-blue"
            >
              Open
            </button>
            <p className="sr-only">{formatLongDate(date)}</p>
          </div>
        </article>
      </div>
    </div>
  );
}

function Heart({ small = false }: { small?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className={small ? "h-3.5 w-3.5 fill-current" : "h-7 w-7 fill-white"} aria-hidden>
      <path d="M12 20s-7-4.4-7-9a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 4.6-7 9-7 9z" />
    </svg>
  );
}

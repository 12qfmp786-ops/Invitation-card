"use client";

import { useEffect, useState } from "react";
import { wedding } from "@/data/wedding";
import { calendarParts, clockLabel, dayNumber, googleCalendarUrl, monthLabel, weddingDate, weekdayLabel, yearNumber } from "@/lib/dates";
import { OrnamentDivider, SideArch } from "./art";

export default function Reception({ onRsvp }: { onRsvp: () => void }) {
  const date = weddingDate();
  const { month, mondayIndex, daysInMonth, day } = calendarParts(date);
  const cells = Array.from({ length: mondayIndex + daysInMonth }, (_, index) => (index < mondayIndex ? null : index - mondayIndex + 1));

  return (
    <section className="relative isolate overflow-hidden px-5 pb-10 pt-10 md:px-12 md:pt-16">
      <SideArch side="left" />
      <SideArch side="right" />

      <div className="relative z-10 mx-auto max-w-xl text-center">
        <h2 className="font-serif text-2xl font-semibold tracking-[0.2em] text-ink md:text-3xl">RECEPTION INFO</h2>
        <h3 className="mt-4 font-serif text-lg tracking-[0.14em] text-ink md:text-xl">THE RECEPTION WILL TAKE PLACE AT:</h3>

        <div className="mt-6 grid grid-cols-2">
          <p className="font-serif tracking-[0.18em] text-blue">{weekdayLabel(date)}</p>
          <p className="font-serif tracking-[0.18em] text-blue">{clockLabel(wedding.dateTime)}</p>
        </div>

        <div className="mt-4 flex items-center justify-center gap-4 text-ink">
          <span className="font-serif text-7xl font-medium leading-none md:text-8xl">{dayNumber(date)}</span>
          <span className="h-16 w-px bg-ink/40" />
          <span className="text-left font-serif text-2xl leading-tight tracking-[0.14em] md:text-3xl">
            {monthLabel(date)}
            <span className="mt-1 block text-xl tracking-[0.18em]">{yearNumber(date)}</span>
          </span>
        </div>

        <h2 className="mt-8 font-serif text-xl tracking-[0.28em] text-blue">COUNTDOWN</h2>
        <Countdown />

        <div className="mt-6 grid grid-cols-2 gap-6">
          <div>
            <p className="font-serif tracking-[0.22em] text-blue">WELCOME</p>
            <p className="mt-1 font-serif text-2xl text-ink">{wedding.welcomeTime}</p>
          </div>
          <div>
            <p className="font-serif tracking-[0.22em] text-blue">RECEPTION</p>
            <p className="mt-1 font-serif text-2xl text-ink">{wedding.receptionTime}</p>
          </div>
        </div>

        <div className="relative mx-auto mt-10 max-w-md px-4 py-8">
          <div className="pointer-events-none absolute inset-2 rounded-md border border-gold/70" />
          <div className="pointer-events-none absolute left-0 top-0 h-8 w-8 rounded-tl-md border-l-4 border-t-4 border-blue/50" />
          <div className="pointer-events-none absolute right-0 top-0 h-8 w-8 rounded-tr-md border-r-4 border-t-4 border-blue/50" />
          <div className="pointer-events-none absolute bottom-0 left-0 h-8 w-8 rounded-bl-md border-b-4 border-l-4 border-blue/50" />
          <div className="pointer-events-none absolute bottom-0 right-0 h-8 w-8 rounded-br-md border-b-4 border-r-4 border-blue/50" />
          <p className="font-serif text-xl text-ink">{month}</p>
          <div className="mt-4 grid grid-cols-7 gap-y-3 border-b border-ink/30 pb-2 font-serif text-sm text-ink-soft">
            {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((label) => (
              <span key={label}>{label}</span>
            ))}
          </div>
          <div className="mt-3 grid grid-cols-7 gap-y-3 font-serif text-ink">
            {cells.map((value, index) => (
              <span key={`${value}-${index}`} className="relative grid h-8 place-items-center">
                {value === day ? (
                  <span className="grid h-8 w-8 place-items-center">
                    <Heart />
                    <span className="relative text-sm text-white">{value}</span>
                  </span>
                ) : (
                  value
                )}
              </span>
            ))}
          </div>
        </div>

        <a href={googleCalendarUrl()} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-2 font-serif text-lg text-blue-deep underline-offset-4 hover:underline">
          <CalendarGlyph />
          Add to Calendar
        </a>

        <button
          type="button"
          onClick={onRsvp}
          className="mx-auto mt-5 block w-full max-w-sm rounded-full bg-[#9eb0c0] px-6 py-3 font-serif text-sm tracking-[0.22em] text-white transition hover:bg-blue-deep"
        >
          CONFIRM ATTENDANCE
        </button>
        <OrnamentDivider className="mt-10" />
      </div>
    </section>
  );
}

function Countdown() {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);

  if (now === null) {
    return <p className="mt-3 font-serif text-xl text-blue">Counting the days…</p>;
  }

  const diff = weddingDate().getTime() - now;
  if (diff <= 0) {
    return <p className="mt-3 font-serif text-xl text-blue">The celebration has begun</p>;
  }

  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);

  return (
    <p className="mt-3 font-serif text-xl text-blue md:text-2xl" aria-live="polite">
      {days} days {hours} hours {minutes} min {seconds} sec
    </p>
  );
}

function Heart() {
  return (
    <svg viewBox="0 0 32 32" className="absolute h-8 w-8 fill-[#6d5346]" aria-hidden>
      <path d="M16 28s-9-6-9-12a5.2 5.2 0 0 1 9-3 5.2 5.2 0 0 1 9 3c0 6-9 12-9 12z" />
    </svg>
  );
}

function CalendarGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <rect x="4" y="5" width="16" height="15" rx="2" />
      <path d="M8 3v4M16 3v4M4 10h16" />
    </svg>
  );
}

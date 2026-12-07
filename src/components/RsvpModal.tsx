"use client";

import { FormEvent, useEffect, useState } from "react";

type Rsvp = {
  name: string;
  attending: boolean;
  createdAt: string;
};

const STORAGE_KEY = "qasr-rsvp";

export default function RsvpModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [name, setName] = useState("");
  const [attending, setAttending] = useState(true);
  const [saved, setSaved] = useState<Rsvp | null>(null);

  useEffect(() => {
    if (!open) return;
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setSaved(JSON.parse(stored) as Rsvp);
      } catch {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim()) return;
    const entry: Rsvp = { name: name.trim(), attending, createdAt: new Date().toISOString() };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entry));
    setSaved(entry);
  };

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/45 p-4" role="dialog" aria-modal="true" aria-labelledby="rsvp-title">
      <button type="button" className="absolute inset-0" aria-label="Close attendance form" onClick={onClose} />
      <form onSubmit={submit} className="relative z-10 w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl sm:p-7">
        <button type="button" onClick={onClose} className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-cream text-ink" aria-label="Close">
          ×
        </button>
        <h2 id="rsvp-title" className="font-serif text-3xl text-[#243246]">Confirm your attendance</h2>
        <p className="mt-2 font-body text-sm leading-relaxed text-[#667588]">
          Your presence would be an honor. Please RSVP so we can prepare the warmest welcome for you.
        </p>

        {saved ? (
          <p className="mt-6 rounded-2xl bg-cream px-4 py-5 font-serif text-xl leading-snug text-ink">
            {saved.attending
              ? `Thank you, ${saved.name}. We cannot wait to celebrate with you.`
              : `Thank you for letting us know, ${saved.name}. You will be missed.`}
          </p>
        ) : (
          <div className="mt-6 space-y-4">
            <label className="block">
              <span className="font-serif text-lg text-[#243246]">Your name</span>
              <input
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Enter your name"
                className="mt-2 w-full rounded-2xl border border-[#e6ebf0] px-4 py-3 font-body text-sm outline-none focus:border-blue"
              />
            </label>
            <fieldset>
              <legend className="font-serif text-lg text-[#243246]">Will you attend?</legend>
              <div className="mt-2 space-y-2">
                <Choice checked={attending} onSelect={() => setAttending(true)} label="I will attend" positive />
                <Choice checked={!attending} onSelect={() => setAttending(false)} label="Sorry, I can't make it" />
              </div>
            </fieldset>
            <button type="submit" disabled={!name.trim()} className="w-full rounded-2xl bg-[#b7c5d1] py-3 font-serif text-lg text-white enabled:hover:bg-blue-deep disabled:cursor-not-allowed">
              Confirm
            </button>
          </div>
        )}
      </form>
    </div>
  );
}

function Choice({ checked, onSelect, label, positive = false }: { checked: boolean; onSelect: () => void; label: string; positive?: boolean }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`flex w-full items-center gap-3 rounded-2xl border px-3 py-3 text-left font-serif text-lg ${checked ? "border-blue bg-[#f4f8fb]" : "border-[#e6ebf0]"}`}
      aria-pressed={checked}
    >
      <span className={`grid h-8 w-8 place-items-center rounded-full text-sm ${checked ? "bg-[#d5e0ea] text-blue-deep" : "bg-[#f2f4f6] text-[#98a4b0]"}`}>
        {positive ? "✓" : "×"}
      </span>
      {label}
    </button>
  );
}

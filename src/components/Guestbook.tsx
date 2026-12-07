"use client";

import { FormEvent, useEffect, useState } from "react";
import { wedding, type Wish } from "@/data/wedding";

const STORAGE_KEY = "qasr-guestbook";

export default function Guestbook() {
  const [wishes, setWishes] = useState<Wish[]>(wedding.wishes);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) return;
    try {
      const parsed = JSON.parse(saved) as Wish[];
      if (Array.isArray(parsed) && parsed.length) setWishes(parsed);
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  const persist = (next: Wish[]) => {
    setWishes(next);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  };

  const suggest = () => {
    const pool = wedding.suggestedWishes;
    const next = pool[Math.floor(Math.random() * pool.length)];
    setMessage(next);
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !message.trim()) {
      setError("Please add your name and a wish.");
      return;
    }
    const entry: Wish = {
      id: crypto.randomUUID(),
      name: name.trim(),
      message: message.trim(),
      createdAt: new Date().toISOString(),
    };
    persist([entry, ...wishes]);
    setName("");
    setMessage("");
    setError("");
  };

  return (
    <section className="relative px-6 pb-8 pt-6 md:px-12">
      <h2 className="text-center font-serif text-2xl font-semibold tracking-[0.22em] text-ink md:text-3xl">GUESTBOOK</h2>
      <form onSubmit={onSubmit} className="mx-auto mt-6 max-w-xl rounded-3xl border border-white/80 bg-white/70 p-5 shadow-sm md:p-6">
        <label className="block">
          <span className="sr-only">Your name</span>
          <input
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Enter your name*"
            className="w-full rounded-xl border border-cream-deep bg-white px-4 py-3 font-body text-sm text-ink outline-none focus:border-blue"
          />
        </label>
        <label className="mt-3 block">
          <span className="sr-only">Your wishes</span>
          <textarea
            required
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Enter your wishes*"
            rows={3}
            className="w-full resize-none rounded-xl border border-cream-deep bg-white px-4 py-3 font-body text-sm text-ink outline-none focus:border-blue"
          />
        </label>
        {error && <p className="mt-2 text-sm text-blue-deep">{error}</p>}
        <div className="mt-4 flex items-center justify-between gap-3">
          <button type="button" onClick={suggest} className="grid h-11 w-11 place-items-center rounded-full bg-cream-deep text-xl" aria-label="Suggest a wish">
            🪄
          </button>
          <button type="submit" className="rounded-full bg-[#9eb0c0] px-6 py-3 font-serif text-sm tracking-[0.18em] text-white hover:bg-blue-deep">
            SEND WISHES
          </button>
        </div>
      </form>

      <ul className="mx-auto mt-6 flex max-w-xl flex-col gap-3">
        {wishes.map((wish) => (
          <li key={wish.id} className="rounded-2xl bg-white/80 px-5 py-4 shadow-sm">
            <p className="font-serif text-lg text-ink">{wish.name}</p>
            <p className="text-xs text-ink-soft">{new Date(wish.createdAt).toLocaleString("en-US")}</p>
            <p className="mt-2 font-body text-[15px] leading-relaxed text-ink">{wish.message}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

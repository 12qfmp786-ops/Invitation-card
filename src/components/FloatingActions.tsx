"use client";

import { useEffect, useRef, useState } from "react";
import { wedding } from "@/data/wedding";
import { whatsappShareUrl } from "@/lib/dates";

export default function FloatingActions({ playOnMount }: { playOnMount: boolean }) {
  const [playing, setPlaying] = useState(false);
  const stopRef = useRef<(() => void) | null>(null);
  const started = useRef(false);

  const stop = () => {
    stopRef.current?.();
    stopRef.current = null;
    setPlaying(false);
  };

  const start = async () => {
    if (wedding.musicSrc) {
      const audio = new Audio(wedding.musicSrc);
      audio.loop = true;
      audio.volume = 0.45;
      try {
        await audio.play();
        stopRef.current = () => {
          audio.pause();
          audio.src = "";
        };
        setPlaying(true);
        return;
      } catch {
        audio.src = "";
      }
    }
    stopRef.current = startSoftMelody();
    setPlaying(true);
  };

  useEffect(() => {
    if (!playOnMount || started.current) return;
    started.current = true;
    void start();
    return () => {
      stop();
      started.current = false;
    };
  }, [playOnMount]);

  const toggle = () => {
    if (playing) stop();
    else void start();
  };

  const share = () => {
    const url = whatsappShareUrl(window.location.href);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="fixed bottom-5 right-4 z-40 flex flex-col items-center gap-3 sm:right-6">
      <button
        type="button"
        onClick={share}
        className="grid h-14 w-14 place-items-center rounded-full bg-[#5f8f72] text-white shadow-lg transition hover:scale-105"
        aria-label="Share on WhatsApp"
      >
        <WhatsAppIcon />
      </button>
      <button
        type="button"
        onClick={toggle}
        className="grid h-12 w-12 place-items-center rounded-full bg-blue-deep text-white shadow-lg"
        aria-label={playing ? "Pause music" : "Play music"}
      >
        <span className="flex h-5 items-end gap-0.5">
          {[0, 1, 2, 3].map((bar) => (
            <span
              key={bar}
              className={`w-1 rounded-full bg-white ${playing ? "eq-bar" : ""}`}
              style={{ height: playing ? "100%" : "35%", animationDelay: `${bar * 0.12}s` }}
            />
          ))}
        </span>
      </button>
    </div>
  );
}

function startSoftMelody() {
  const context = new AudioContext();
  const master = context.createGain();
  master.gain.value = 0.05;
  master.connect(context.destination);
  const notes = [261.63, 329.63, 392.0, 493.88, 392.0, 329.63];
  let step = 0;
  const timer = window.setInterval(() => {
    const osc = context.createOscillator();
    const gain = context.createGain();
    osc.type = "sine";
    osc.frequency.value = notes[step % notes.length];
    gain.gain.setValueAtTime(0.0001, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.35, context.currentTime + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 1.5);
    osc.connect(gain);
    gain.connect(master);
    osc.start();
    osc.stop(context.currentTime + 1.6);
    step += 1;
  }, 780);

  return () => {
    window.clearInterval(timer);
    void context.close();
  };
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7 fill-current" aria-hidden>
      <path d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.74.46 3.44 1.34 4.94L2 22l5.39-1.4a10 10 0 0 0 4.65 1.18h.01c5.46 0 9.89-4.4 9.89-9.83C21.94 6.4 17.5 2 12.04 2zm5.76 14.07c-.24.68-1.4 1.3-1.94 1.38-.5.08-1.12.11-1.81-.11-.42-.14-.95-.31-1.64-.6-2.88-1.24-4.76-4.14-4.9-4.33-.14-.19-1.16-1.54-1.16-2.94 0-1.4.73-2.09 1-2.37.24-.26.64-.38.96-.38.12 0 .23 0 .33.01.29.01.44-.07.69.53.24.62.84 2.14.91 2.3.08.16.12.34.02.54-.1.2-.14.32-.28.5-.14.16-.3.37-.42.5-.14.14-.28.29-.12.55.16.26.7 1.15 1.5 1.86 1.03.92 1.9 1.2 2.18 1.34.28.14.44.12.6-.07.16-.2.7-.82.88-1.1.18-.28.38-.23.64-.14.26.1 1.66.78 1.94.92.28.14.47.22.54.34.07.12.07.7-.17 1.38z" />
    </svg>
  );
}

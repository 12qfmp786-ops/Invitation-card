import { wedding } from "@/data/wedding";
import { mapsDirectionsUrl, mapsEmbedUrl } from "@/lib/dates";

export default function Venue() {
  return (
    <section className="relative px-6 pb-4 md:px-12">
      <div className="mx-auto max-w-xl text-center">
        <h3 className="font-serif text-xl tracking-[0.16em] text-ink md:text-2xl">WEDDING RECEPTION VENUE</h3>
        <p className="mt-3 font-serif text-2xl text-ink">{wedding.venue.name}</p>
        <p className="font-serif text-lg text-ink-soft">{wedding.venue.city}</p>
        <p className="mx-auto mt-1 max-w-sm font-body text-sm text-ink-soft">{wedding.venue.address}</p>

        <div className="mt-5 overflow-hidden rounded-2xl border border-cream-deep shadow-sm">
          <iframe
            title="Wedding venue map"
            src={mapsEmbedUrl()}
            className="h-64 w-full md:h-80"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <a href={mapsDirectionsUrl()} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 font-serif text-lg text-blue-deep hover:underline">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
            <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" />
            <circle cx="12" cy="10" r="2.2" />
          </svg>
          Get directions
        </a>
      </div>
    </section>
  );
}

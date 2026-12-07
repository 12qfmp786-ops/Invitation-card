import { wedding } from "@/data/wedding";
import { clockLabel, dayNumber, monthLabel, weekdayLabel, weddingDate, yearNumber } from "@/lib/dates";
import { CornerSpray, OrnamentDivider } from "./art";

export default function Ceremony() {
  const date = weddingDate();

  return (
    <section className="relative isolate overflow-hidden px-6 pb-8 pt-6 md:px-16 md:pb-14 md:pt-8">
      <CornerSpray className="pointer-events-none absolute -left-6 top-[52%] hidden w-36 md:block" />
      <CornerSpray className="pointer-events-none absolute -right-6 top-[52%] hidden w-36 -scale-x-100 md:block" />

      <h2 className="text-center font-serif text-2xl font-semibold tracking-[0.18em] text-ink md:text-3xl">CEREMONY INFO</h2>

      <div className="mx-auto mt-8 grid max-w-xl grid-cols-[1fr_auto_1fr] items-center gap-4 text-center">
        <ParentBlock
          label={wedding.groom.parentsLabel}
          father={wedding.groom.father}
          mother={wedding.groom.mother}
        />
        <span className="h-16 w-px bg-gold/70" aria-hidden />
        <ParentBlock
          label={wedding.bride.parentsLabel}
          father={wedding.bride.father}
          mother={wedding.bride.mother}
        />
      </div>

      <div className="mx-auto mt-10 max-w-lg text-center">
        <p className="font-serif text-sm tracking-[0.28em] text-ink md:text-base">WE JOYFULLY ANNOUNCE</p>
        <p className="mt-2 font-serif text-sm tracking-[0.22em] text-ink md:text-base">THE WEDDING OF OUR CHILDREN</p>
        <h3 className="mt-5 font-script text-5xl text-ink md:text-6xl">{wedding.groom.first} {wedding.groom.last}</h3>
        <p className="font-script text-4xl text-ink">&</p>
        <h3 className="font-script text-5xl text-ink md:text-6xl">{wedding.bride.first} {wedding.bride.last}</h3>
      </div>

      <div className="relative mx-auto mt-12 max-w-xl text-center">
        <p className="font-serif text-xl tracking-[0.35em] text-ink">{wedding.ceremonyName.toUpperCase()}</p>
        <p className="mt-2 font-serif text-lg tracking-[0.18em] text-ink md:text-xl">{wedding.venue.name.toUpperCase()}</p>

        <div className="mt-6 grid grid-cols-2 items-center">
          <p className="font-serif tracking-[0.2em] text-blue">AT {clockLabel(wedding.dateTime)}</p>
          <p className="font-serif tracking-[0.2em] text-blue">{weekdayLabel(date)}</p>
        </div>

        <div className="mt-4 flex items-center justify-center gap-4 text-ink">
          <span className="font-serif text-7xl font-medium leading-none md:text-8xl">{dayNumber(date)}</span>
          <span className="h-16 w-px bg-ink/40" />
          <span className="text-left font-serif text-2xl leading-tight tracking-[0.14em] md:text-3xl">
            {monthLabel(date)}
            <span className="mt-1 block text-xl tracking-[0.18em]">{yearNumber(date)}</span>
          </span>
        </div>
        <OrnamentDivider className="mt-8" />
      </div>
    </section>
  );
}

function ParentBlock({ label, father, mother }: { label: string; father: string; mother: string }) {
  return (
    <div>
      <p className="font-serif text-sm tracking-wide text-ink-soft">{label}</p>
      <p className="mt-2 font-serif text-xl text-ink md:text-2xl">{father}</p>
      <p className="font-serif text-xl text-ink md:text-2xl">{mother}</p>
    </div>
  );
}

import { wedding } from "@/data/wedding";
import { CornerSpray, ScheduleIcon } from "./art";

export default function Schedule() {
  return (
    <section className="relative overflow-hidden px-6 pb-8 pt-12 md:px-16">
      <CornerSpray className="pointer-events-none absolute -right-6 top-24 w-44 -scale-x-100 opacity-90" />
      <h2 className="relative text-center font-serif text-2xl font-semibold tracking-[0.16em] text-ink md:text-3xl">
        WEDDING DAY SCHEDULE
      </h2>
      <ol className="relative mx-auto mt-8 max-w-md">
        {wedding.schedule.map((item, index) => (
          <li key={item.time + item.title} className="grid grid-cols-[4.5rem_1rem_1fr] items-start gap-2 pb-6 sm:grid-cols-[7.5rem_1.25rem_1fr] sm:gap-3">
            <div className="flex items-center justify-end gap-1 pt-0.5 sm:gap-2">
              <span className="hidden sm:block">
                <ScheduleIcon name={item.icon} />
              </span>
              <span className="font-serif text-base text-ink sm:text-lg">{item.time}</span>
            </div>
            <div className="relative flex justify-center">
              <span className="z-10 mt-2 h-2.5 w-2.5 rounded-full bg-[#6d5346]" />
              {index < wedding.schedule.length - 1 && <span className="absolute top-3 h-[calc(100%+1.25rem)] w-px bg-[#6d5346]/70" />}
            </div>
            <p className="pt-0.5 font-serif text-base leading-snug text-blue-deep sm:text-lg">{item.title}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

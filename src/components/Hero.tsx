import { wedding } from "@/data/wedding";
import { PalaceHero } from "./art";

export default function Hero() {
  return (
    <section className="relative isolate min-h-[760px] overflow-hidden sm:min-h-[860px] md:min-h-[920px]">
      <PalaceHero />
      <div className="relative z-10 flex flex-col items-center px-16 pt-28 text-center sm:px-28 sm:pt-36 md:pt-40">
        <p className="font-serif text-[11px] tracking-[0.42em] text-blue-deep sm:text-xs">WELCOME TO OUR WEDDING</p>
        <h1 className="mt-8 font-serif text-[2.6rem] font-medium uppercase leading-none tracking-[0.12em] text-name sm:text-6xl sm:tracking-[0.16em] md:text-7xl">
          {wedding.groom.first}
          <span className="my-1 block font-script text-4xl normal-case tracking-normal text-blue sm:text-5xl">&</span>
          {wedding.bride.first}
        </h1>
      </div>
    </section>
  );
}

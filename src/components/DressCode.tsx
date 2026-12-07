import { wedding } from "@/data/wedding";
import { CornerSpray, OrnamentDivider } from "./art";

export default function DressCode() {
  return (
    <section className="relative overflow-hidden px-6 pb-4 pt-8 md:px-12">
      <CornerSpray className="pointer-events-none absolute -left-8 top-0 w-40 opacity-90" />
      <div className="relative mx-auto max-w-xl text-center">
        <OrnamentDivider />
        <h2 className="mt-8 font-serif text-2xl font-semibold tracking-[0.2em] text-ink md:text-3xl">DRESS CODE</h2>
        <p className="mt-3 font-serif text-xl text-blue">{wedding.dressCode.label}</p>
        <div className="mt-6 flex items-center justify-center gap-4">
          {wedding.dressCode.colors.map((color) => (
            <span key={color} className="h-12 w-12 rounded-full shadow-inner" style={{ backgroundColor: color }} />
          ))}
        </div>
      </div>
    </section>
  );
}

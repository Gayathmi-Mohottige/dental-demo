import Reveal from "./Reveal";

const stats = [
  { v: "15+", l: "years caring for smiles" },
  { v: "12k", l: "treatments completed" },
  { v: "6", l: "specialist dentists" },
  { v: "4.9★", l: "average patient rating" },
];

export default function Stats() {
  return (
    <section className="px-4 sm:px-6">
      <Reveal className="mx-auto max-w-5xl">
        <div className="grid grid-cols-2 gap-6 rounded-3xl bg-teal px-6 py-10 text-white shadow-soft md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.l} className="text-center">
              <p className="font-display text-4xl font-extrabold">{s.v}</p>
              <p className="mx-auto mt-1 max-w-[9rem] text-sm text-white/80">{s.l}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

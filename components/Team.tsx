import Reveal from "./Reveal";

const team = [
  { name: "Dr. Amara Silva", role: "Principal Dentist", spec: "Cosmetic & implants", img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80" },
  { name: "Dr. James Okafor", role: "Orthodontist", spec: "Invisalign & braces", img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=600&q=80" },
  { name: "Dr. Mei Tanaka", role: "Paediatric Dentist", spec: "Children's care", img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=600&q=80" },
  { name: "Dr. Leah Brooks", role: "Hygienist", spec: "Preventive care", img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80" },
];

export default function Team() {
  return (
    <section id="team" className="bg-white px-4 py-20 sm:px-6 md:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="max-w-2xl">
          <p className="font-display text-sm font-bold uppercase tracking-wide text-teal">The team</p>
          <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
            Gentle hands, friendly faces
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m, i) => (
            <Reveal key={m.name} delay={(i % 4) * 0.06}>
              <div className="group overflow-hidden rounded-3xl border border-line bg-mist shadow-soft-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-soft">
                <div className="aspect-[4/5] overflow-hidden">
                  <div
                    className="h-full w-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                    style={{ backgroundImage: `url(${m.img})` }}
                    role="img"
                    aria-label={m.name}
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-lg font-bold text-ink">{m.name}</h3>
                  <p className="text-sm font-medium text-teal">{m.role}</p>
                  <p className="mt-1 text-sm text-slate">{m.spec}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

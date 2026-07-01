import Reveal from "./Reveal";
import { HeartHandshake, Cpu, Wallet, Clock, Moon, ShieldCheck } from "lucide-react";

const feats = [
  { icon: HeartHandshake, title: "Anxiety-friendly", desc: "Sedation options, calm rooms and a team that never rushes you." },
  { icon: Cpu, title: "Latest technology", desc: "Digital scans and same-day crowns - less waiting, more comfort." },
  { icon: Wallet, title: "Transparent pricing", desc: "Clear quotes up front and interest-free payment plans." },
  { icon: Clock, title: "Flexible hours", desc: "Early mornings, late evenings and Saturday appointments." },
  { icon: Moon, title: "Emergency access", desc: "Same-week urgent slots so you're never left in pain." },
  { icon: ShieldCheck, title: "Insurance accepted", desc: "We handle the paperwork with most major providers." },
];

export default function Features() {
  return (
    <section className="bg-white px-4 py-20 sm:px-6 md:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="max-w-2xl">
          <p className="font-display text-sm font-bold uppercase tracking-wide text-coral">Why Bloom</p>
          <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
            Care that actually feels good
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {feats.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 0.06}>
              <div className="flex gap-4">
                <span className="grid h-12 w-12 flex-shrink-0 place-items-center rounded-2xl bg-coral/10 text-coral">
                  <f.icon className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-ink">{f.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate">{f.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

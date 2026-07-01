import Reveal from "./Reveal";
import { Stethoscope, Sparkles, Smile, AlignHorizontalDistributeCenter, Anchor, Baby, ShieldPlus, Zap } from "lucide-react";

const services = [
  { icon: Stethoscope, title: "General Dentistry", desc: "Check-ups, cleanings, fillings and everything that keeps teeth healthy." },
  { icon: Sparkles, title: "Cosmetic Dentistry", desc: "Veneers, bonding and smile makeovers designed around your face." },
  { icon: Smile, title: "Teeth Whitening", desc: "Safe, dentist-supervised whitening for a brighter, natural shade." },
  { icon: AlignHorizontalDistributeCenter, title: "Invisalign & Braces", desc: "Discreet clear aligners and modern orthodontics for all ages." },
  { icon: Anchor, title: "Dental Implants", desc: "Permanent, natural-looking replacements for missing teeth." },
  { icon: ShieldPlus, title: "Root Canal", desc: "Gentle, virtually pain-free treatment to save damaged teeth." },
  { icon: Baby, title: "Children's Dentistry", desc: "Friendly first visits that build healthy habits for life." },
  { icon: Zap, title: "Emergency Care", desc: "Same-week slots for pain, chips and knocked-out teeth." },
];

export default function Services() {
  return (
    <section id="services" className="px-4 py-20 sm:px-6 md:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="max-w-2xl">
          <p className="font-display text-sm font-bold uppercase tracking-wide text-teal">What we do</p>
          <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
            Complete care under one gentle roof
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={(i % 4) * 0.06}>
              <div className="group h-full rounded-3xl border border-line bg-white p-6 shadow-soft-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-soft">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-teal/10 text-teal transition-colors group-hover:bg-teal group-hover:text-white">
                  <s.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-ink">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

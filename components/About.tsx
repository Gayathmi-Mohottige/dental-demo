import Reveal from "./Reveal";
import { Check } from "lucide-react";

const ABOUT_IMAGE =
  "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1000&q=80";

const points = [
  "A calm, spa-like practice designed to ease nerves",
  "Every treatment explained clearly before we start",
  "One team that follows your care from first visit onward",
];

export default function About() {
  return (
    <section id="about" className="px-4 py-20 sm:px-6 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <Reveal>
          <div className="overflow-hidden rounded-[2.5rem] shadow-soft">
            <div
              className="aspect-[5/4] w-full bg-cover bg-center"
              style={{ backgroundImage: `url(${ABOUT_IMAGE})` }}
              role="img"
              aria-label="Inside the Bloom Dental practice"
            />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="font-display text-sm font-bold uppercase tracking-wide text-teal">Our practice</p>
          <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
            A dentist you will actually look forward to
          </h2>
          <p className="mt-6 text-lg text-slate">
            Bloom started with a simple idea: going to the dentist should not feel
            like something to dread. We built a practice around comfort - gentle
            hands, honest advice, and time to answer every question.
          </p>
          <ul className="mt-8 space-y-4">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-3">
                <span className="mt-0.5 grid h-6 w-6 flex-shrink-0 place-items-center rounded-full bg-teal text-white">
                  <Check className="h-4 w-4" strokeWidth={3} />
                </span>
                <span className="text-slate">{p}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

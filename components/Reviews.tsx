import Reveal from "./Reveal";
import { Star } from "lucide-react";

const reviews = [
  { text: "I've been terrified of dentists my whole life. Bloom is the first place I haven't dreaded going. Genuinely gentle.", name: "Sarah T.", detail: "Nervous patient" },
  { text: "Got Invisalign here and the results are unreal. The whole team explained every step and never made me feel rushed.", name: "Daniel M.", detail: "Invisalign patient" },
  { text: "Took my two kids and they actually want to go back. The paediatric team is magic with little ones.", name: "Priya R.", detail: "Parent of two" },
];

export default function Reviews() {
  return (
    <section id="reviews" className="px-4 py-20 sm:px-6 md:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="max-w-2xl">
          <p className="font-display text-sm font-bold uppercase tracking-wide text-coral">Patient stories</p>
          <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
            Smiles worth talking about
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {reviews.map((r, i) => (
            <Reveal key={r.name} delay={i * 0.08}>
              <figure className="flex h-full flex-col rounded-3xl border border-line bg-white p-7 shadow-soft-sm">
                <div className="flex gap-1 text-coral">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-coral" />
                  ))}
                </div>
                <blockquote className="mt-5 flex-1 text-ink/90">&ldquo;{r.text}&rdquo;</blockquote>
                <figcaption className="mt-6 border-t border-line pt-5">
                  <p className="font-bold text-ink">{r.name}</p>
                  <p className="text-sm text-slate">{r.detail}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import Reveal from "./Reveal";

const faqs = [
  { q: "Will my treatment hurt?", a: "We go out of our way to keep things comfortable — modern numbing, gentle technique, and sedation options for anxious patients. Most people are surprised how little they feel." },
  { q: "Do you take my insurance?", a: "We work with most major providers and handle the paperwork for you. Bring your details to your first visit and we'll check your cover before any treatment." },
  { q: "What happens at my first visit?", a: "A relaxed chat about your goals, a full check-up and digital scans, then a clear plan with costs up front. No surprises, no pressure." },
  { q: "Do you see children?", a: "Absolutely. Our paediatric team makes first visits fun and calm, building habits that last a lifetime." },
  { q: "I'm in pain right now — can I be seen today?", a: "We keep same-week emergency slots for pain, swelling, chips and knocked-out teeth. Call us or use the chat and we'll fit you in as fast as we can." },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-white px-4 py-20 sm:px-6 md:py-28">
      <div className="mx-auto max-w-3xl">
        <Reveal className="text-center">
          <p className="font-display text-sm font-bold uppercase tracking-wide text-teal">Good to know</p>
          <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
            Questions, answered
          </h2>
        </Reveal>

        <div className="mt-12 space-y-3">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={i * 0.04}>
              <div className="overflow-hidden rounded-2xl border border-line bg-mist">
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left"
                  aria-expanded={open === i}
                >
                  <span className="font-display text-lg font-bold text-ink">{f.q}</span>
                  <span className="grid h-7 w-7 flex-shrink-0 place-items-center rounded-full bg-teal text-white">
                    {open === i ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>
                {open === i && <p className="px-5 pb-5 text-slate">{f.a}</p>}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

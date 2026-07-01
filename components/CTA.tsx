import Reveal from "./Reveal";
import { Calendar, Phone } from "lucide-react";

export default function CTA() {
  return (
    <section className="px-4 pb-8 sm:px-6">
      <Reveal className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-ink px-6 py-16 text-center text-white sm:py-20">
          <div className="pointer-events-none absolute -left-20 top-0 h-64 w-64 rounded-full bg-teal/30 blur-3xl" />
          <div className="pointer-events-none absolute -right-16 bottom-0 h-56 w-56 rounded-full bg-coral/25 blur-3xl" />
          <div className="relative">
            <h2 className="mx-auto max-w-xl font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
              Ready for a healthier, happier smile?
            </h2>
            <p className="mx-auto mt-4 max-w-md text-white/75">
              New patients are always welcome. Book online in a minute, or give us a call.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <a href="#booking" className="inline-flex items-center justify-center gap-2 rounded-full bg-coral px-7 py-3.5 font-semibold text-white transition-transform hover:scale-105">
                <Calendar className="h-5 w-5" /> Book online
              </a>
              <a href="tel:+10000000000" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-7 py-3.5 font-semibold text-white transition-colors hover:bg-white/10">
                <Phone className="h-5 w-5" /> (020) 7946 0000
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

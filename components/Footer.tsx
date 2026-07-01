import { Sparkles, MapPin, Clock, Phone, Mail } from "lucide-react";

const links = ["Services", "About", "Our team", "Reviews", "FAQ", "Book online"];

export default function Footer() {
  return (
    <footer className="px-4 py-14 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-teal text-white">
                <Sparkles className="h-5 w-5" />
              </span>
              <span className="font-display text-xl font-bold text-ink">Bloom<span className="text-teal">Dental</span></span>
            </div>
            <p className="mt-3 text-sm text-slate">Gentle, modern dentistry for the whole family.</p>
          </div>

          <div>
            <p className="font-display font-bold text-ink">Explore</p>
            <ul className="mt-3 space-y-2">
              {links.map((l) => (
                <li key={l}><a href="#" className="text-sm text-slate transition-colors hover:text-teal">{l}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-display font-bold text-ink">Visit us</p>
            <p className="mt-3 flex items-start gap-2 text-sm text-slate"><MapPin className="mt-0.5 h-4 w-4 text-teal" /> 14 Garden Row, London SE1</p>
            <p className="mt-2 flex items-center gap-2 text-sm text-slate"><Clock className="h-4 w-4 text-teal" /> Mon–Sat · 8am–7pm</p>
          </div>

          <div>
            <p className="font-display font-bold text-ink">Get in touch</p>
            <p className="mt-3 flex items-center gap-2 text-sm text-slate"><Phone className="h-4 w-4 text-teal" /> (020) 7946 0000</p>
            <p className="mt-2 flex items-center gap-2 text-sm text-slate"><Mail className="h-4 w-4 text-teal" /> hello@bloomdental.co</p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-2 border-t border-line pt-6 text-xs text-slate sm:flex-row">
          <p>© {new Date().getFullYear()} Bloom Dental. All rights reserved.</p>
          <p>A demo by your studio.</p>
        </div>
      </div>
    </footer>
  );
}

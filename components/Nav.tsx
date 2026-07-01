"use client";

import { useEffect, useState } from "react";
import { Sparkles, Phone, Menu as MenuIcon, X } from "lucide-react";

const links = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Team", href: "#team" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled ? "bg-mist/90 shadow-soft-sm backdrop-blur" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <a href="#top" className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-teal text-white">
            <Sparkles className="h-5 w-5" />
          </span>
          <span className="font-display text-xl font-bold text-ink">
            Bloom<span className="text-teal">Dental</span>
          </span>
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm font-medium text-slate transition-colors hover:text-teal"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href="tel:+10000000000"
            className="hidden items-center gap-2 text-sm font-semibold text-ink lg:flex"
          >
            <Phone className="h-4 w-4 text-teal" /> (020) 7946 0000
          </a>
          <a
            href="#booking"
            className="hidden rounded-full bg-coral px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-105 sm:block"
          >
            Book now
          </a>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
            className="rounded-lg p-1.5 md:hidden"
          >
            {open ? <X className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="bg-mist/95 shadow-soft-sm backdrop-blur md:hidden">
          <ul className="flex flex-col px-4 py-2">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 font-medium text-ink"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <a
              href="#booking"
              onClick={() => setOpen(false)}
              className="my-2 rounded-full bg-coral px-5 py-3 text-center font-semibold text-white"
            >
              Book now
            </a>
          </ul>
        </div>
      )}
    </header>
  );
}

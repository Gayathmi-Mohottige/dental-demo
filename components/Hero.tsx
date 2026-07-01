"use client";

import { motion } from "motion/react";
import { Star, Calendar, ShieldCheck } from "lucide-react";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1100&q=80";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-4 pb-16 pt-28 sm:px-6 sm:pt-36">
      {/* soft blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <div className="absolute -left-24 top-10 h-80 w-80 rounded-full bg-teal/15 blur-3xl" />
        <div className="absolute -right-16 top-40 h-72 w-72 rounded-full bg-coral/15 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-sky/10 blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-1.5 text-sm font-medium text-slate shadow-soft-sm"
          >
            <span className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-coral text-coral" />
              ))}
            </span>
            4.9 from 2,000+ happy patients
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mt-6 font-display text-5xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-6xl md:text-7xl"
          >
            Dentistry that feels <span className="text-teal">calm</span>, not clinical.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.22 }}
            className="mt-6 max-w-md text-lg text-slate"
          >
            Gentle, modern care for the whole family - from check-ups to
            confident new smiles. Anxious patients welcome, always.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.34 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <a
              href="#booking"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-coral px-7 py-3.5 font-semibold text-white shadow-soft transition-transform hover:scale-105"
            >
              <Calendar className="h-5 w-5" /> Book an appointment
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center rounded-full border border-line bg-white px-7 py-3.5 font-semibold text-ink transition-colors hover:bg-white/60"
            >
              Explore services
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-8 flex items-center gap-2 text-sm text-slate"
          >
            <ShieldCheck className="h-5 w-5 text-teal" />
            Most insurances accepted · Same-week emergency slots
          </motion.div>
        </div>

        {/* image + floating card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="overflow-hidden rounded-[2.5rem] shadow-soft">
            <div
              className="aspect-[4/5] w-full bg-cover bg-center"
              style={{ backgroundImage: `url(${HERO_IMAGE})` }}
              role="img"
              aria-label="A calm dental appointment at Bloom Dental"
            />
          </div>
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            style={{ willChange: "transform" }}
            className="absolute -bottom-5 -left-5 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-soft"
          >
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-teal/10 text-teal">
              <Calendar className="h-6 w-6" />
            </span>
            <div>
              <p className="text-sm font-bold text-ink">Next available</p>
              <p className="text-xs text-slate">Tomorrow · 9:30 AM</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

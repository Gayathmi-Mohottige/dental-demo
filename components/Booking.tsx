"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Check, Calendar, Clock, Phone, ShieldCheck, Loader2 } from "lucide-react";

const services = [
  "General check-up & clean",
  "Cosmetic consultation",
  "Teeth whitening",
  "Invisalign / braces",
  "Dental implant consult",
  "Emergency / pain",
];

// 9:00–17:00, half-hour slots. A few marked taken for realism.
const allSlots = ["09:00", "09:30", "10:00", "10:30", "11:00", "11:30", "13:00", "13:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30"];
const taken = new Set(["10:30", "13:30", "15:00"]);

export default function Booking() {
  const [service, setService] = useState(services[0]);
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState("");
  const [form, setForm] = useState({ name: "", phone: "", email: "" });
  const [status, setStatus] = useState<"idle" | "saving" | "done">("idle");
  const [ref, setRef] = useState("");

  function confirm(e: React.FormEvent) {
    e.preventDefault();
    if (!slot || !date) return;
    setStatus("saving");
    // 👉 To persist bookings, POST this to Supabase or an API route here.
    setTimeout(() => {
      setRef("BLM-" + Math.floor(1000 + Math.random() * 9000));
      setStatus("done");
    }, 700);
  }

  return (
    <section id="booking" className="px-4 py-20 sm:px-6 md:py-28">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-white shadow-soft">
        <div className="grid md:grid-cols-[0.9fr_1.1fr]">
          {/* left panel */}
          <div className="relative overflow-hidden bg-teal p-8 text-white sm:p-10">
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
            <p className="font-display text-sm font-bold uppercase tracking-wide text-white/80">
              Book online
            </p>
            <h2 className="mt-3 font-display text-4xl font-extrabold leading-tight">
              Your next appointment, in under a minute
            </h2>
            <p className="mt-4 text-white/85">
              Pick a service and a time that suits you. No account, no waiting on
              hold - we will confirm by text.
            </p>
            <ul className="mt-8 space-y-4 text-sm">
              <li className="flex items-center gap-3"><ShieldCheck className="h-5 w-5" /> Most insurances accepted</li>
              <li className="flex items-center gap-3"><Clock className="h-5 w-5" /> Same-week emergency slots</li>
              <li className="flex items-center gap-3"><Phone className="h-5 w-5" /> Prefer to call? (020) 7946 0000</li>
            </ul>
          </div>

          {/* right: form / confirmation */}
          <div className="p-8 sm:p-10">
            <AnimatePresence mode="wait">
              {status === "done" ? (
                <motion.div
                  key="done"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex h-full flex-col items-center justify-center py-8 text-center"
                >
                  <div className="grid h-16 w-16 place-items-center rounded-full bg-teal/10 text-teal">
                    <Check className="h-8 w-8" strokeWidth={3} />
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-extrabold text-ink">
                    Appointment requested
                  </h3>
                  <p className="mt-3 max-w-sm text-slate">
                    Thanks {form.name || "there"} - we have pencilled in{" "}
                    <b className="text-ink">{service}</b> on{" "}
                    <b className="text-ink">{date}</b> at{" "}
                    <b className="text-ink">{slot}</b>. Ref{" "}
                    <b className="text-teal">{ref}</b>. We will text you a
                    confirmation shortly.
                  </p>
                  <button
                    onClick={() => { setStatus("idle"); setSlot(""); }}
                    className="mt-8 rounded-full border border-line px-6 py-3 font-semibold text-ink transition-colors hover:bg-mist"
                  >
                    Book another
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  onSubmit={confirm}
                >
                  <Label>Service</Label>
                  <select value={service} onChange={(e) => setService(e.target.value)} className={inputCls}>
                    {services.map((s) => <option key={s}>{s}</option>)}
                  </select>

                  <div className="mt-5 grid gap-5 sm:grid-cols-2">
                    <div>
                      <Label>Preferred date</Label>
                      <div className="relative">
                        <Calendar className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-teal" />
                        <input type="date" required value={date} onChange={(e) => setDate(e.target.value)} className={`${inputCls} pl-10`} />
                      </div>
                    </div>
                    <div>
                      <Label>Your phone</Label>
                      <input required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className={inputCls} placeholder="(020) 7946 0000" />
                    </div>
                  </div>

                  <Label className="mt-5">Pick a time</Label>
                  <div className="grid grid-cols-4 gap-2 sm:grid-cols-5">
                    {allSlots.map((t) => {
                      const isTaken = taken.has(t);
                      const active = slot === t;
                      return (
                        <button
                          key={t}
                          type="button"
                          disabled={isTaken}
                          onClick={() => setSlot(t)}
                          className={`rounded-xl border py-2 text-sm font-semibold transition-all ${
                            isTaken
                              ? "cursor-not-allowed border-line bg-mist text-slate/40 line-through"
                              : active
                              ? "border-teal bg-teal text-white shadow-soft-sm"
                              : "border-line bg-white text-ink hover:border-teal hover:text-teal"
                          }`}
                        >
                          {t}
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-5 grid gap-5 sm:grid-cols-2">
                    <div>
                      <Label>Full name</Label>
                      <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputCls} placeholder="Jane Doe" />
                    </div>
                    <div>
                      <Label>Email</Label>
                      <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={inputCls} placeholder="you@email.com" />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={!slot || !date || status === "saving"}
                    className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-coral py-4 font-semibold text-white shadow-soft transition-transform hover:scale-[1.01] disabled:opacity-50"
                  >
                    {status === "saving" ? (
                      <><Loader2 className="h-5 w-5 animate-spin" /> Booking…</>
                    ) : slot ? (
                      `Confirm ${slot} appointment`
                    ) : (
                      "Pick a time to continue"
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

const inputCls =
  "w-full rounded-xl border border-line bg-mist px-4 py-3 text-ink outline-none transition-colors focus:border-teal focus:bg-white";

function Label({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <label className={`mb-1.5 block text-sm font-semibold text-ink ${className}`}>{children}</label>;
}

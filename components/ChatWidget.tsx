"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Send, Sparkles } from "lucide-react";
import BloomieMascot from "./BloomieMascot";

type Msg = { role: "user" | "assistant"; content: string };

const GREETING: Msg = {
  role: "assistant",
  content:
    "Hi, I'm Bloomie 🌸 your Bloom Dental assistant. Ask me about services, hours or insurance - or tell me what's bothering you and I'll help.",
};

const chips = ["Book an appointment", "Opening hours", "I'm in pain", "Do you take my insurance?"];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([GREETING]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  async function send(text: string) {
    const clean = text.trim();
    if (!clean || typing) return;
    const next = [...messages, { role: "user" as const, content: clean }];
    setMessages(next);
    setInput("");
    setTyping(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });
      const data = await res.json();
      setMessages((m) => [...m, { role: "assistant", content: data.reply }]);
    } catch {
      setMessages((m) => [
        ...m,
        { role: "assistant", content: "Sorry - I had trouble connecting. Please call (020) 7946 0000 and we'll help right away." },
      ]);
    } finally {
      setTyping(false);
    }
  }

  return (
    <>
      {/* launcher */}
      <div className="fixed bottom-5 right-5 z-40">
        {/* attention pulse ring (closed only) */}
        {!open && (
          <motion.span
            className="absolute inset-0 rounded-full bg-teal"
            animate={{ scale: [1, 1.65], opacity: [0.45, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
            aria-hidden
          />
        )}
        {/* notification badge (closed only) */}
        {!open && (
          <span className="absolute -right-0.5 -top-0.5 z-10 grid h-5 w-5 place-items-center rounded-full border-2 border-white bg-coral text-[10px] font-bold text-white">
            1
          </span>
        )}
        <button
          onClick={() => setOpen((o) => !o)}
          className="relative flex h-[4.5rem] w-[4.5rem] items-center justify-center overflow-visible rounded-full bg-gradient-to-br from-teal to-sky text-white shadow-soft transition-transform hover:scale-105"
          aria-label={open ? "Close chat" : "Chat with Bloomie"}
        >
          <AnimatePresence mode="wait" initial={false}>
            {open ? (
              <motion.span
                key="x"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
              >
                <X className="h-6 w-6" />
              </motion.span>
            ) : (
              <motion.span
                key="m"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
              >
                <BloomieMascot />
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 280, damping: 26 }}
            className="fixed bottom-28 right-5 z-40 flex h-[32rem] max-h-[calc(100vh-7rem)] w-[calc(100vw-2.5rem)] max-w-sm flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-soft"
          >
            {/* header */}
            <div className="flex items-center gap-3 bg-teal px-5 py-4 text-white">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-white/15">
                <Sparkles className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display font-bold leading-none">Bloomie</p>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-white/80">
                  <span className="h-2 w-2 rounded-full bg-green-300" /> Usually replies instantly
                </p>
              </div>
            </div>

            {/* messages */}
            <div ref={scrollRef} className="min-h-0 flex-1 space-y-3 overflow-y-auto bg-mist p-4">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm ${
                    m.role === "user"
                      ? "rounded-br-sm bg-teal text-white"
                      : "rounded-bl-sm border border-line bg-white text-ink"
                  }`}>
                    {m.content}
                  </div>
                </div>
              ))}
              {typing && (
                <div className="flex justify-start">
                  <div className="flex gap-1 rounded-2xl rounded-bl-sm border border-line bg-white px-4 py-3">
                    {[0, 1, 2].map((d) => (
                      <motion.span
                        key={d}
                        className="h-2 w-2 rounded-full bg-slate/40"
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{ duration: 1, repeat: Infinity, delay: d * 0.2 }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* quick replies (only before first user message) */}
              {messages.length === 1 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {chips.map((c) => (
                    <button
                      key={c}
                      onClick={() => send(c)}
                      className="rounded-full border border-teal/40 bg-white px-3 py-1.5 text-xs font-medium text-teal transition-colors hover:bg-teal hover:text-white"
                    >
                      {c}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* input */}
            <form
              onSubmit={(e) => { e.preventDefault(); send(input); }}
              className="flex items-center gap-2 border-t border-line bg-white p-3"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a message…"
                className="min-w-0 flex-1 rounded-full bg-mist px-4 py-2.5 text-sm text-ink outline-none focus:ring-2 focus:ring-teal/30"
              />
              <button
                type="submit"
                disabled={!input.trim() || typing}
                className="grid h-10 w-10 flex-shrink-0 place-items-center rounded-full bg-coral text-white transition-transform hover:scale-105 disabled:opacity-50"
                aria-label="Send"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

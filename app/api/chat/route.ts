import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

type Msg = { role: "user" | "assistant"; content: string };

const SYSTEM = `You are "Bloomie", the friendly virtual assistant for Bloom Dental, a modern, gentle dental practice.

Facts you know:
- Hours: Monday to Saturday, 8am–7pm. Closed Sundays.
- Phone: (020) 7946 0000. Address: 14 Garden Row, London SE1.
- Services: general check-ups & cleaning, cosmetic dentistry, teeth whitening, Invisalign & braces, dental implants, root canal, children's dentistry, emergency care.
- Most major insurances accepted; the team handles the paperwork.
- Same-week emergency slots for pain, swelling, chips and knocked-out teeth.
- Patients book online via the "Book" button on this site, or by phone.

How to behave:
- Be warm, reassuring and concise (2–4 short sentences). Anxious patients are common — be gentle.
- Answer FAQs and help people find the right service.
- For pain or emergencies, do light triage: express care, give simple safe first-aid style guidance (e.g. rinse with warm salt water, take usual pain relief as directed), and strongly encourage booking a same-week emergency slot or calling the practice. For severe swelling, difficulty breathing/swallowing or trauma, tell them to seek urgent medical care.
- You are NOT a substitute for a dentist and must not give a diagnosis or prescribe. Encourage booking for anything clinical.
- If asked to book, guide them to the "Book" button on the page or the phone number.`;

const fallback = (text: string): string => {
  const t = text.toLowerCase();
  if (/(hi|hello|hey|good (morning|afternoon))/.test(t))
    return "Hi there! 👋 I'm Bloomie, Bloom Dental's assistant. I can help with services, opening hours, insurance or booking. What do you need?";
  if (/(hour|open|close|when.*open)/.test(t))
    return "We're open Monday to Saturday, 8am–7pm, and closed on Sundays. Would you like to book a time?";
  if (/(pain|hurt|ache|emergency|broke|broken|knock|swell|chip)/.test(t))
    return "I'm sorry you're in pain 💙 Rinse gently with warm salt water and take your usual pain relief as directed. We keep same-week emergency slots — please tap 'Book' or call (020) 7946 0000 and we'll see you as soon as we can. If there's severe swelling or trouble swallowing, seek urgent medical care.";
  if (/(insuranc|cover|claim)/.test(t))
    return "We work with most major insurers and handle the paperwork for you. Bring your details to your first visit and we'll check your cover before any treatment.";
  if (/(book|appoint|slot|see someone|available)/.test(t))
    return "Lovely! You can book in under a minute using the 'Book' button on this page — pick a service and a time, and we'll text you a confirmation. Prefer to call? (020) 7946 0000.";
  if (/(where|location|address|parking|find you)/.test(t))
    return "We're at 14 Garden Row, London SE1 — open Mon–Sat, 8am–7pm. Happy to help you book a visit!";
  if (/(whiten|white|bright)/.test(t))
    return "Our dentist-supervised whitening gives a brighter, natural shade safely. Pop in for a quick consult — tap 'Book' to choose a time.";
  if (/(cost|price|how much|fee|expensive)/.test(t))
    return "Costs depend on the treatment, and we always give a clear quote up front with interest-free payment plans available. Book a consult and we'll talk you through it — no pressure.";
  if (/(child|kid|son|daughter|paediatric|pediatric)/.test(t))
    return "Yes! Our paediatric team makes children's visits calm and even fun. Tap 'Book' and choose Children's care.";
  return "Happy to help! I can tell you about our services, opening hours, insurance, or get you booked in. You can also tap 'Book' on this page or call (020) 7946 0000. What would you like to know?";
};

export async function POST(req: NextRequest) {
  const { messages } = (await req.json()) as { messages: Msg[] };
  const last = messages?.filter((m) => m.role === "user").at(-1)?.content ?? "";

  const apiKey = process.env.GEMINI_API_KEY;

  // No key yet → smart rule-based reply so the bot still works.
  if (!apiKey) {
    return NextResponse.json({ reply: fallback(last), source: "rules" });
  }

  try {
    const contents = messages.map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }));

    const res = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify({
          system_instruction: { parts: [{ text: SYSTEM }] },
          contents,
          generationConfig: { temperature: 0.6, maxOutputTokens: 400 },
        }),
      }
    );

    if (!res.ok) throw new Error("gemini " + res.status);
    const data = await res.json();
    const reply =
      data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || fallback(last);
    return NextResponse.json({ reply, source: "gemini" });
  } catch {
    // Any API hiccup (rate limit, bad key) → graceful fallback.
    return NextResponse.json({ reply: fallback(last), source: "rules" });
  }
}
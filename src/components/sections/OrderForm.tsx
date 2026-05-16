"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Instagram, Mail, MessageCircle, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { brand } from "@/lib/data";

const occasions = [
  "Birthday",
  "Wedding / Anniversary",
  "Baby Shower",
  "Kid's Party",
  "Office / Corporate",
  "Just Because",
];

const flavours = [
  "Chocolate Truffle",
  "Red Velvet",
  "Biscoff",
  "Pistachio Rose",
  "Vanilla Berry",
  "Salted Caramel",
  "Mango Cardamom",
  "Surprise Me",
];

const sizes = ["0.5 kg", "1 kg", "1.5 kg", "2 kg+", "Tiered"];

export function OrderForm() {
  const params = useSearchParams();
  const preset = params.get("cake");

  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    name: "",
    contact: "",
    occasion: "",
    flavours: [] as string[],
    size: "",
    date: "",
    headcount: "",
    notes: preset ? `Inspired by: ${preset}\n` : "",
  });

  useEffect(() => {
    if (preset) setForm((f) => ({ ...f, notes: `Inspired by: ${preset}\n` }));
  }, [preset]);

  const toggleFlavour = (f: string) =>
    setForm((s) => ({
      ...s,
      flavours: s.flavours.includes(f)
        ? s.flavours.filter((x) => x !== f)
        : [...s.flavours, f],
    }));

  const set = <K extends keyof typeof form>(k: K, v: (typeof form)[K]) =>
    setForm((s) => ({ ...s, [k]: v }));

  const canStep2 =
    form.name.trim().length > 1 && form.contact.trim().length > 4 && form.occasion;
  const canStep3 = form.flavours.length > 0 && form.size && form.date;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="py-16">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1.6fr,1fr]">
          {/* The form */}
          <div className="relative overflow-hidden rounded-[28px] bg-cream-100/70 p-5 ring-1 ring-cocoa-700/10 sm:rounded-[36px] sm:p-6 md:p-10">
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-blush-200/50 blur-3xl" />
            <div className="pointer-events-none absolute -left-16 bottom-0 h-48 w-48 rounded-full bg-butter-200/40 blur-3xl" />

            {/* Stepper */}
            <ol className="relative mb-10 grid grid-cols-3 gap-2">
              {[
                { n: 1, label: "About you" },
                { n: 2, label: "Your cake" },
                { n: 3, label: "Finish" },
              ].map((s) => (
                <li key={s.n} className="flex flex-col items-center gap-2 text-center sm:flex-row sm:gap-3 sm:text-left">
                  <span
                    className={cn(
                      "grid h-8 w-8 shrink-0 place-items-center rounded-full border text-sm font-medium transition-colors",
                      step >= s.n
                        ? "border-cocoa-700 bg-cocoa-700 text-cream-100"
                        : "border-cocoa-700/20 bg-cream-50 text-cocoa-700/60",
                    )}
                  >
                    {step > s.n ? <Check size={14} /> : s.n}
                  </span>
                  <span
                    className={cn(
                      "text-[10px] font-medium uppercase tracking-wider sm:text-xs md:text-sm",
                      step >= s.n ? "text-cocoa-800" : "text-cocoa-700/50",
                    )}
                  >
                    {s.label}
                  </span>
                </li>
              ))}
            </ol>

            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="rounded-3xl bg-cocoa-800 p-8 text-cream-100 md:p-12"
                >
                  <Sparkles className="text-blush-300" size={28} />
                  <h3 className="mt-4 font-display text-3xl font-semibold md:text-4xl text-balance">
                    Got it, {form.name.split(" ")[0] || "friend"} — yum on the way.
                  </h3>
                  <p className="mt-3 max-w-lg text-cream-200/80 text-pretty">
                    I&apos;ve received your request and will reply within a day
                    with a sketch, quote and confirmation. If your date is in
                    the next 72 hours, please also drop me a DM so I can
                    prioritise.
                  </p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Button
                      href={brand.instagram}
                      external
                      variant="secondary"
                      withArrow={false}
                    >
                      <Instagram size={16} className="mr-1" /> DM me now
                    </Button>
                    <Button
                      onClick={() => {
                        setSubmitted(false);
                        setStep(1);
                        setForm({
                          name: "",
                          contact: "",
                          occasion: "",
                          flavours: [],
                          size: "",
                          date: "",
                          headcount: "",
                          notes: "",
                        });
                      }}
                      variant="ghost"
                      withArrow={false}
                      className="border-cream-100/30 text-cream-100 hover:bg-cream-100/10"
                    >
                      Submit another
                    </Button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key={`step-${step}`}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.3 }}
                  onSubmit={submit}
                  className="space-y-6"
                >
                  {step === 1 && (
                    <>
                      <Field label="Your name">
                        <input
                          type="text"
                          required
                          value={form.name}
                          onChange={(e) => set("name", e.target.value)}
                          placeholder="e.g. Simran Kaur"
                          className="input"
                        />
                      </Field>
                      <Field label="Phone or Instagram handle">
                        <input
                          type="text"
                          required
                          value={form.contact}
                          onChange={(e) => set("contact", e.target.value)}
                          placeholder="e.g. +91 98765 43210 or @yourhandle"
                          className="input"
                        />
                      </Field>
                      <Field label="What's the occasion?">
                        <div className="flex flex-wrap gap-2">
                          {occasions.map((o) => (
                            <ChipButton
                              key={o}
                              active={form.occasion === o}
                              onClick={() => set("occasion", o)}
                            >
                              {o}
                            </ChipButton>
                          ))}
                        </div>
                      </Field>
                    </>
                  )}

                  {step === 2 && (
                    <>
                      <Field label="Pick your flavour(s) — multi-select welcome">
                        <div className="flex flex-wrap gap-2">
                          {flavours.map((f) => (
                            <ChipButton
                              key={f}
                              active={form.flavours.includes(f)}
                              onClick={() => toggleFlavour(f)}
                            >
                              {f}
                            </ChipButton>
                          ))}
                        </div>
                      </Field>

                      <Field label="Size">
                        <div className="flex flex-wrap gap-2">
                          {sizes.map((s) => (
                            <ChipButton
                              key={s}
                              active={form.size === s}
                              onClick={() => set("size", s)}
                            >
                              {s}
                            </ChipButton>
                          ))}
                        </div>
                      </Field>

                      <div className="grid gap-4 md:grid-cols-2">
                        <Field label="Date needed">
                          <input
                            type="date"
                            required
                            value={form.date}
                            onChange={(e) => set("date", e.target.value)}
                            className="input"
                          />
                        </Field>
                        <Field label="Headcount (optional)">
                          <input
                            type="text"
                            value={form.headcount}
                            onChange={(e) => set("headcount", e.target.value)}
                            placeholder="e.g. 12 guests"
                            className="input"
                          />
                        </Field>
                      </div>
                    </>
                  )}

                  {step === 3 && (
                    <>
                      <Field label="Tell me more (theme, colours, message on top, dietary asks)">
                        <textarea
                          rows={6}
                          value={form.notes}
                          onChange={(e) => set("notes", e.target.value)}
                          placeholder="e.g. Pastel pink theme, gold accents, message: 'Happy 30th Anaya!', no nuts please."
                          className="input resize-none"
                        />
                      </Field>

                      <div className="rounded-2xl bg-cocoa-700/5 p-4 text-sm text-cocoa-700/80">
                        <p>
                          By submitting, you&apos;ll receive a reply within 24
                          hours with a sketch and a quote. No payment yet — we
                          confirm details first.
                        </p>
                      </div>
                    </>
                  )}

                  <div className="flex items-center justify-between gap-3 pt-4">
                    <button
                      type="button"
                      onClick={() => setStep((s) => Math.max(1, s - 1))}
                      disabled={step === 1}
                      className={cn(
                        "text-sm text-cocoa-700/70 transition-colors hover:text-cocoa-800",
                        step === 1 && "invisible",
                      )}
                    >
                      ← Back
                    </button>

                    {step < 3 ? (
                      <Button
                        type="button"
                        onClick={() => setStep((s) => s + 1)}
                        variant="primary"
                      >
                        {step === 1 ? "Next: your cake" : "Next: details"}
                      </Button>
                    ) : (
                      <Button type="submit" variant="primary">
                        Send to Archita
                      </Button>
                    )}
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          {/* Sidebar */}
          <aside className="space-y-4">
            <div className="rounded-3xl bg-cocoa-800 p-6 text-cream-100 ring-1 ring-cocoa-700/10">
              <p className="font-hand text-2xl text-blush-300">prefer to text?</p>
              <p className="mt-1 font-display text-2xl font-semibold">
                I read every DM.
              </p>
              <div className="mt-5 space-y-2.5">
                <a
                  href={brand.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-2xl bg-cream-100/10 px-4 py-3 transition-colors hover:bg-cream-100 hover:text-cocoa-800"
                >
                  <span className="flex items-center gap-2 text-sm">
                    <Instagram size={16} /> {brand.instagramHandle}
                  </span>
                  <span className="text-xs opacity-70 group-hover:opacity-100">
                    open →
                  </span>
                </a>
                <a
                  href={`mailto:${brand.email}`}
                  className="group flex items-center justify-between gap-3 rounded-2xl bg-cream-100/10 px-4 py-3 transition-colors hover:bg-cream-100 hover:text-cocoa-800"
                >
                  <span className="flex items-center gap-2 text-sm">
                    <Mail size={16} /> {brand.email}
                  </span>
                  <span className="text-xs opacity-70 group-hover:opacity-100">
                    open →
                  </span>
                </a>
                <div className="flex items-center gap-2 rounded-2xl bg-cream-100/10 px-4 py-3 text-sm">
                  <MessageCircle size={16} /> {brand.whatsappNumber}
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-cream-100/70 p-6 ring-1 ring-cocoa-700/10">
              <p className="font-hand text-xl text-blush-500">heads up</p>
              <p className="mt-1 font-display text-xl font-semibold text-cocoa-800">
                Lead times
              </p>
              <ul className="mt-3 space-y-2.5 text-sm text-cocoa-700/80">
                <li className="flex justify-between gap-3 border-b border-cocoa-700/10 pb-2">
                  <span>Signature cakes</span>
                  <span className="font-medium text-cocoa-800">2–3 days</span>
                </li>
                <li className="flex justify-between gap-3 border-b border-cocoa-700/10 pb-2">
                  <span>Custom theme / fondant</span>
                  <span className="font-medium text-cocoa-800">5–7 days</span>
                </li>
                <li className="flex justify-between gap-3">
                  <span>Tiered & weddings</span>
                  <span className="font-medium text-cocoa-800">3–4 weeks</span>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </Container>

      {/* shared input styles */}
      <style>{`
        .input {
          width: 100%;
          background: #FFFBF5;
          border: 1px solid rgba(61,40,23,0.15);
          border-radius: 16px;
          padding: 14px 16px;
          font-size: 15px;
          color: #2A1A0F;
          transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
        }
        .input::placeholder {
          color: rgba(61,40,23,0.4);
        }
        .input:focus {
          outline: none;
          border-color: #5A3A26;
          background: #fff;
          box-shadow: 0 0 0 4px rgba(232,155,150,0.25);
        }
      `}</style>
    </section>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-medium uppercase tracking-wider text-cocoa-700/70">
        {label}
      </span>
      {children}
    </label>
  );
}

function ChipButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-full border px-4 py-2 text-sm transition-all",
        active
          ? "border-cocoa-700 bg-cocoa-700 text-cream-100"
          : "border-cocoa-700/15 bg-cream-50 text-cocoa-700 hover:border-cocoa-700/40 hover:bg-cream-100",
      )}
    >
      {children}
    </button>
  );
}

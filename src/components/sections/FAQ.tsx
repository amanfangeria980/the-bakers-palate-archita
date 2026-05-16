"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/Badge";
import { faqs } from "@/lib/data";

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="relative py-16 md:py-24 lg:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1fr,1.4fr]">
          <div>
            <SectionLabel>Good to know</SectionLabel>
            <Reveal>
              <h2 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-cocoa-800 md:text-5xl text-balance">
                Questions,
                <br />
                <span className="italic text-blush-500">answered.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-md text-cocoa-700/80 text-pretty">
                Couldn&apos;t find what you&apos;re looking for? Slide into the
                DMs and ask — I read every one.
              </p>
            </Reveal>
          </div>

          <div className="divide-y divide-cocoa-700/10 rounded-3xl border border-cocoa-700/10 bg-cream-100/60">
            {faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <div key={f.q}>
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left transition-colors hover:bg-cream-100"
                  >
                    <span className="font-display text-lg font-medium text-cocoa-800 md:text-xl">
                      {f.q}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-cocoa-700 text-cream-100"
                    >
                      <Plus size={16} />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          height: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
                          opacity: { duration: 0.25, delay: 0.05 },
                        }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-6 text-cocoa-700/85 text-pretty">
                          {f.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}

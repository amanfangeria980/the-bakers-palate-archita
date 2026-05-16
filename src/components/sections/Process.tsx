"use client";

import { motion } from "framer-motion";
import { MessageSquareHeart, PencilRuler, Cookie, PartyPopper } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/Badge";
import { process } from "@/lib/data";

const icons = [MessageSquareHeart, PencilRuler, Cookie, PartyPopper];

export function Process() {
  return (
    <section className="relative py-16 md:py-24 lg:py-28">
      <Container>
        <div className="grid gap-8 md:gap-12 md:grid-cols-[1fr,2fr]">
          <div>
            <SectionLabel>How it works</SectionLabel>
            <Reveal>
              <h2 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-cocoa-800 md:text-5xl text-balance">
                From DM
                <br />
                to <span className="italic text-blush-500">dessert.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-md text-cocoa-700/80 text-pretty">
                A simple four-step rhythm I&apos;ve refined over hundreds of
                custom cakes. No pressure, no boilerplate quotes — just a
                conversation.
              </p>
            </Reveal>
          </div>

          <div className="relative">
            {/* vertical decorative line */}
            <div className="absolute left-7 top-3 bottom-3 hidden w-px bg-gradient-to-b from-cocoa-700/20 via-cocoa-700/10 to-transparent md:block" />

            <div className="space-y-6">
              {process.map((p, i) => {
                const Icon = icons[i];
                return (
                  <motion.div
                    key={p.step}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: i * 0.08 }}
                    viewport={{ once: true, amount: 0.3 }}
                    className="group relative flex items-start gap-6 rounded-3xl bg-cream-100/0 p-3 transition-colors hover:bg-cream-100/70"
                  >
                    <div className="relative grid h-14 w-14 shrink-0 place-items-center rounded-full bg-cream-100 ring-1 ring-cocoa-700/15 transition-all duration-300 group-hover:bg-cocoa-700 group-hover:text-cream-100">
                      <Icon size={20} strokeWidth={1.6} />
                    </div>
                    <div className="flex-1 pt-1">
                      <div className="flex items-baseline gap-3">
                        <span className="font-hand text-2xl text-blush-500">
                          {p.step}
                        </span>
                        <h3 className="font-display text-2xl font-semibold text-cocoa-800">
                          {p.title}
                        </h3>
                      </div>
                      <p className="mt-2 max-w-xl text-cocoa-700/80">
                        {p.body}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

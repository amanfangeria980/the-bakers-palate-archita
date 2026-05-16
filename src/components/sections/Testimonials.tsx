"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal, RevealStagger, revealChild } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/Badge";
import { testimonials } from "@/lib/data";

export function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-cream-100 py-16 md:py-24 lg:py-28">
      <div className="absolute left-1/2 top-0 -translate-x-1/2">
        <Quote
          size={420}
          strokeWidth={0.7}
          className="text-cocoa-700/[0.04]"
        />
      </div>

      <Container className="relative">
        <div className="text-center">
          <SectionLabel className="justify-center">
            Word of mouth
          </SectionLabel>
          <Reveal>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight text-cocoa-800 sm:text-4xl md:text-6xl text-balance">
              Loved by the people
              <br />
              <span className="italic text-blush-500">who love cake.</span>
            </h2>
          </Reveal>
        </div>

        <RevealStagger className="mt-12 grid gap-5 md:mt-16 md:gap-6 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.name}
              variants={revealChild}
              className="relative flex flex-col gap-4 rounded-3xl bg-cream-50 p-6 ring-1 ring-cocoa-700/10 shadow-[0_20px_60px_-30px_rgba(61,40,23,0.25)] sm:gap-5 sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex">
                  {[0, 1, 2, 3, 4].map((j) => (
                    <Star
                      key={j}
                      size={16}
                      fill="currentColor"
                      className="text-butter-400"
                    />
                  ))}
                </div>
                <span className="text-[10px] uppercase tracking-wider text-cocoa-700/50 sm:text-xs">
                  Cake: {t.cake}
                </span>
              </div>

              <blockquote className="font-display text-lg leading-relaxed text-cocoa-800 text-pretty sm:text-xl md:text-2xl">
                &ldquo;{t.text}&rdquo;
              </blockquote>

              <figcaption className="flex items-center gap-3 pt-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-blush-300 font-display text-base font-semibold text-cocoa-800">
                  {t.name.charAt(0)}
                </span>
                <div>
                  <p className="text-sm font-medium text-cocoa-800">{t.name}</p>
                  <p className="text-xs text-cocoa-700/60">{t.location}</p>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </RevealStagger>
      </Container>
    </section>
  );
}

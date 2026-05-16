"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { stats } from "@/lib/data";

export function About() {
  return (
    <section className="relative overflow-hidden py-16 md:py-24 lg:py-28">
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div className="relative">
            <Reveal>
              <div className="relative h-[520px] w-full overflow-hidden rounded-[40px] ring-1 ring-cocoa-700/10">
                <Image
                  src="/portraits/archita-with-logo.jpg"
                  alt="Archita Jain with The Baker's Palate logo"
                  fill
                  className="object-cover object-[55%_center]"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-cocoa-900/50 via-transparent to-transparent" />
              </div>
            </Reveal>

            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: -8 }}
              whileInView={{ opacity: 1, scale: 1, rotate: -6 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              viewport={{ once: true }}
              className="absolute -right-6 -top-6 hidden h-32 w-32 place-items-center rounded-full bg-blush-300 text-cocoa-800 shadow-xl md:grid"
            >
              <div className="text-center">
                <p className="font-hand text-xl leading-none">100%</p>
                <p className="font-display text-2xl font-semibold leading-none">eggless</p>
                <p className="mt-0.5 text-[10px] uppercase tracking-wider">always</p>
              </div>
            </motion.div>

            <Reveal delay={0.2}>
              <div className="absolute -bottom-8 -left-6 max-w-[260px] rounded-2xl bg-cream-50 p-5 shadow-xl ring-1 ring-cocoa-700/10">
                <p className="font-hand text-2xl text-blush-500 leading-tight">
                  &ldquo;Baking is how I tell stories.&rdquo;
                </p>
                <p className="mt-2 text-sm text-cocoa-700/80">— Archita Jain</p>
              </div>
            </Reveal>
          </div>

          <div>
            <SectionLabel>The Baker</SectionLabel>
            <Reveal>
              <h2 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-cocoa-800 md:text-5xl text-balance">
                A home kitchen,
                <br />
                an oven that knows me,
                <br />
                <span className="italic text-blush-500">and you.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-6 space-y-4 text-cocoa-700/85 text-pretty">
                <p>
                  Hi, I&apos;m Archita. I started The Baker&apos;s Palate
                  out of a stubborn belief that eggless cakes deserved to be
                  soft, soulful and stunning — not an afterthought.
                </p>
                <p>
                  I bake from my home kitchen in Ludhiana and ship one
                  cake at a time. Every order is mine end-to-end:
                  sourcing, sponge, fillings, fondant, finish, the little
                  hand-painted detail that nobody asked for but everyone
                  notices.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="/about" variant="primary">
                  Read my story
                </Button>
                <Button href="/order" variant="ghost">
                  Start an order
                </Button>
              </div>
            </Reveal>

            <div className="mt-12 grid grid-cols-2 gap-5 md:grid-cols-4">
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  viewport={{ once: true }}
                  className="rounded-2xl border border-cocoa-700/10 bg-cream-100/60 p-4"
                >
                  <p className="font-display text-3xl font-semibold text-cocoa-800">
                    {s.value}
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-wider text-cocoa-700/70">
                    {s.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/Badge";
import { CakeImage } from "@/components/ui/CakeImage";
import { cakes } from "@/lib/data";

const cats = [
  {
    name: "Signature",
    blurb: "The classics regulars order on autopilot.",
    color: "bg-blush-200",
    accent: "text-blush-600",
  },
  {
    name: "Anniversary",
    blurb: "Milestones in sugar — silver, golden, the in-between.",
    color: "bg-cream-200",
    accent: "text-cocoa-700",
  },
  {
    name: "Birthday",
    blurb: "Joyful, personal, photo-ready.",
    color: "bg-butter-200",
    accent: "text-butter-400",
  },
  {
    name: "Theme",
    blurb: "Hand-sculpted toppers, your story in sugar.",
    color: "bg-pistachio-200",
    accent: "text-pistachio-400",
  },
  {
    name: "Cupcakes",
    blurb: "Pick two flavours, take home a dozen happy moments.",
    color: "bg-blush-300",
    accent: "text-blush-600",
  },
  {
    name: "Donuts",
    blurb: "Soft, glazed, filled — joy in edible form.",
    color: "bg-butter-300",
    accent: "text-butter-400",
  },
];

export function Categories() {
  return (
    <section className="relative overflow-hidden bg-cocoa-800 py-16 text-cream-100 md:py-24 lg:py-28">
      <div className="absolute inset-0 noise" />
      <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-blush-400/15 blur-3xl" />
      <div className="absolute -right-20 bottom-10 h-96 w-96 rounded-full bg-butter-300/10 blur-3xl" />

      <Container className="relative">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <SectionLabel className="text-cream-200/80">What I bake</SectionLabel>
            <Reveal>
              <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl md:text-6xl text-balance">
                A cake for every
                <br />
                <span className="italic text-blush-300">small big moment.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal>
            <p className="max-w-md text-cream-200/80 text-pretty">
              Six categories, infinite combinations. Pick a starting point —
              we&apos;ll personalise the rest together.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {cats.map((c, i) => {
            const sample = cakes.find((x) => x.category === c.name);
            const count = cakes.filter((x) => x.category === c.name).length;
            return (
              <motion.div
                key={c.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: i * 0.07 }}
                viewport={{ once: true, amount: 0.2 }}
              >
                <Link
                  href={`/cakes?cat=${encodeURIComponent(c.name)}`}
                  className="group relative flex h-full flex-col overflow-hidden rounded-[28px] bg-cocoa-700/40 ring-1 ring-cream-100/10 transition-all duration-500 hover:bg-cocoa-700/60 hover:ring-cream-100/20"
                >
                  <div className="relative aspect-[5/4] overflow-hidden">
                    {sample && (
                      <CakeImage
                        src={sample.image}
                        fallback={sample.fallback}
                        alt={c.name}
                        fill
                        className="object-cover transition-transform duration-[1500ms] ease-out group-hover:scale-110"
                        sizes="(max-width: 768px) 90vw, 33vw"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-cocoa-900/80 via-cocoa-900/20 to-transparent" />
                    <span
                      className={`absolute left-5 top-5 rounded-full px-3 py-1 text-xs font-medium text-cocoa-800 ${c.color}`}
                    >
                      {count} {count === 1 ? "bake" : "bakes"}
                    </span>
                  </div>

                  <div className="flex flex-1 items-end justify-between gap-4 p-6">
                    <div>
                      <p className="font-display text-2xl font-semibold leading-tight">
                        {c.name}
                      </p>
                      <p className="mt-1.5 max-w-[230px] text-sm text-cream-200/70 text-pretty">
                        {c.blurb}
                      </p>
                    </div>
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-cream-100 text-cocoa-800 transition-all duration-300 group-hover:rotate-45">
                      <ArrowUpRight size={16} />
                    </span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

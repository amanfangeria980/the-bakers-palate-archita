"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal, RevealStagger, revealChild } from "@/components/ui/Reveal";
import { SectionLabel, Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { CakeImage } from "@/components/ui/CakeImage";
import { cakes } from "@/lib/data";

export function Featured() {
  const items = cakes.filter((c) => c.feature).slice(0, 3);

  return (
    <section className="relative py-16 md:py-24 lg:py-28">
      <Container>
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <SectionLabel>Signatures</SectionLabel>
            <Reveal>
              <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight text-cocoa-800 sm:text-4xl md:text-6xl text-balance">
                The cakes people
                <br />
                <span className="italic text-blush-500">come back for.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal>
            <p className="max-w-md text-cocoa-700/80 text-pretty">
              These three live rent-free in our regulars&apos; phones. Each
              one is fully customisable — flavour, finish, size, message.
            </p>
          </Reveal>
        </div>

        <RevealStagger className="mt-14 grid gap-6 md:grid-cols-3">
          {items.map((cake, i) => (
            <motion.article
              key={cake.slug}
              variants={revealChild}
              className="group relative flex flex-col overflow-hidden rounded-[28px] bg-cream-100 ring-1 ring-cocoa-700/10"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <CakeImage
                  src={cake.image}
                  fallback={cake.fallback}
                  alt={cake.name}
                  fill
                  className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                  sizes="(max-width: 768px) 90vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-cocoa-900/60 via-cocoa-900/0 to-transparent opacity-80" />
                <div className="absolute left-4 top-4 flex gap-2">
                  <Badge color={i === 0 ? "blush" : i === 1 ? "butter" : "pistachio"}>
                    {cake.tags[0]}
                  </Badge>
                </div>
                <Link
                  href={`/cakes#${cake.slug}`}
                  aria-label={`See ${cake.name}`}
                  className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-cream-50 text-cocoa-800 transition-all duration-300 group-hover:rotate-45 group-hover:bg-cocoa-700 group-hover:text-cream-100"
                >
                  <ArrowUpRight size={16} />
                </Link>

                <div className="absolute inset-x-4 bottom-4 text-cream-100">
                  <p className="font-display text-2xl font-semibold leading-tight">
                    {cake.name}
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-wider text-cream-200/80">
                    {cake.category}
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-3 p-6">
                <p className="font-hand text-lg text-blush-500 -mb-1">
                  {cake.flavour}
                </p>
                <p className="text-sm text-cocoa-700/85 text-pretty">
                  {cake.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {cake.tags.slice(1).map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-cocoa-700/5 px-2.5 py-1 text-[11px] text-cocoa-700/75"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </RevealStagger>

        <Reveal>
          <div className="mt-12 flex justify-center">
            <Button href="/cakes" variant="primary">
              See the full gallery
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

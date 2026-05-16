"use client";

import { motion } from "framer-motion";
import { Instagram } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { brand } from "@/lib/data";

export function CTA() {
  return (
    <section className="relative py-12 md:py-16 lg:py-20">
      <Container>
        <div className="relative overflow-hidden rounded-[40px] bg-blush-300 px-6 py-14 text-cocoa-800 sm:px-8 sm:py-20 md:px-16 md:py-28">
          <div className="absolute inset-0 noise" />

          {/* decorative drips */}
          <svg
            viewBox="0 0 1200 60"
            preserveAspectRatio="none"
            className="absolute -top-1 left-0 h-6 w-full text-cream-50"
          >
            <path
              d="M0 0 Q 50 60 100 0 T 200 0 T 300 0 T 400 0 T 500 0 T 600 0 T 700 0 T 800 0 T 900 0 T 1000 0 T 1100 0 T 1200 0 L 1200 -10 L 0 -10 Z"
              fill="currentColor"
            />
          </svg>

          <motion.div
            animate={{ rotate: [0, 8, 0, -8, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-10 top-10 opacity-30"
          >
            <svg width="220" height="220" viewBox="0 0 100 100" fill="none">
              <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="0.4" strokeDasharray="3 3" />
              <circle cx="50" cy="50" r="30" stroke="currentColor" strokeWidth="0.4" />
              <circle cx="50" cy="50" r="20" stroke="currentColor" strokeWidth="0.4" strokeDasharray="2 4" />
            </svg>
          </motion.div>

          <div className="relative max-w-3xl">
            <Reveal>
              <p className="font-hand text-2xl text-cocoa-800/80">
                Got an occasion in mind?
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-2 font-display text-4xl font-semibold leading-[0.95] tracking-tight sm:text-5xl md:text-7xl text-balance">
                Let&apos;s bake
                <br />
                something{" "}
                <span className="italic">unforgettable.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-xl text-cocoa-800/80 md:text-lg text-pretty">
                Drop a DM with your date, headcount and a flavour you love.
                I&apos;ll come back with a sketch, a quote and a timeline within
                a day.
              </p>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="mt-10 flex flex-wrap gap-3">
                <Button href="/order" variant="primary">
                  Start a custom order
                </Button>
                <Button
                  href={brand.instagram}
                  external
                  variant="light"
                  withArrow={false}
                  className="bg-cream-50"
                >
                  <Instagram size={16} className="mr-1" />
                  DM on Instagram
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}

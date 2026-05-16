"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Sparkles, Star, Leaf } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { CakeImage } from "@/components/ui/CakeImage";
import { cakes } from "@/lib/data";

export function Hero() {
  const reduce = useReducedMotion();
  const [cardA, cardB, cardC] = cakes;

  return (
    <section className="relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24 md:pt-40 md:pb-32">
      {/* ambient background shapes */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-20 h-72 w-72 rounded-full bg-blush-200/60 blur-3xl" />
        <div className="absolute right-0 top-40 h-96 w-96 rounded-full bg-butter-200/50 blur-3xl" />
        <div className="absolute bottom-10 left-1/3 h-80 w-80 rounded-full bg-pistachio-200/40 blur-3xl" />
      </div>

      <Container className="relative">
        <div className="grid items-center gap-10 sm:gap-12 lg:grid-cols-[1.05fr,1fr]">
          <div className="relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full border border-cocoa-700/15 bg-cream-100/70 px-3 py-1.5 text-xs font-medium text-cocoa-700 backdrop-blur"
            >
              <span className="flex h-2 w-2 rounded-full bg-blush-400">
                <span className="absolute h-2 w-2 animate-ping rounded-full bg-blush-400/60" />
              </span>
              Now taking orders for May & June celebrations
            </motion.div>

            <h1 className="mt-6 font-display text-[clamp(2.2rem,7vw,5.5rem)] font-semibold leading-[0.98] tracking-tight text-cocoa-800 text-balance">
              Cakes that taste
              <br />
              like a{" "}
              <span className="relative inline-block">
                <span className="relative z-10 italic">love&nbsp;letter</span>
                <svg
                  viewBox="0 0 300 24"
                  preserveAspectRatio="none"
                  className="absolute -bottom-2 left-0 h-3 w-full text-blush-300"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="6"
                  strokeLinecap="round"
                >
                  <motion.path
                    d="M3 16 Q 80 4 160 12 T 297 8"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.6, delay: 0.6, ease: "easeOut" }}
                  />
                </svg>
              </span>
              .
              <br />
              <span className="font-hand text-blush-500 font-normal">
                100% eggless, always.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-cocoa-700/80 md:text-lg text-pretty">
              I&apos;m Archita — a home-baker in Ludhiana sculpting custom cakes,
              fondant art and signature bakes from a little kitchen with a very
              big oven. Every order is hand-built, eggless, and made just for you.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button href="/order" variant="primary">
                Start your cake
              </Button>
              <Button href="/cakes" variant="ghost">
                Browse the gallery
              </Button>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-cocoa-700/80">
              <div className="flex items-center gap-2">
                <Leaf size={16} className="text-pistachio-400" />
                100% eggless · home-baked · Ludhiana
              </div>
              <div className="hidden h-6 w-px bg-cocoa-700/15 md:block" />
              <div className="flex items-center gap-2">
                <Star size={16} fill="currentColor" className="text-butter-400" />
                Hand-crafted, never mass-produced
              </div>
            </div>
          </div>

          {/* Hero visual collage */}
          <div className="relative h-[400px] sm:h-[500px] md:h-[620px]">
            <motion.div
              initial={{ opacity: 0, y: 30, rotate: -4 }}
              animate={{ opacity: 1, y: 0, rotate: -4 }}
              transition={{ duration: 0.9, delay: 0.1 }}
              className="absolute left-0 top-4 z-10 h-56 w-40 overflow-hidden rounded-[24px] shadow-2xl ring-1 ring-cocoa-700/10 sm:top-6 sm:h-72 sm:w-56 sm:rounded-[28px] md:h-80 md:w-64"
            >
              <CakeImage
                src={cardA.image}
                fallback={cardA.fallback}
                alt={cardA.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 50vw, 30vw"
                priority
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40, rotate: 5 }}
              animate={{ opacity: 1, y: 0, rotate: 5 }}
              transition={{ duration: 0.9, delay: 0.25 }}
              className="absolute right-0 top-0 h-64 w-44 overflow-hidden rounded-[28px] shadow-2xl ring-1 ring-cocoa-700/10 sm:right-2 sm:h-80 sm:w-64 sm:rounded-[32px] md:h-96 md:w-80"
            >
              <CakeImage
                src={cardB.image}
                fallback={cardB.fallback}
                alt={cardB.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 60vw, 35vw"
                priority
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50, rotate: -3 }}
              animate={{ opacity: 1, y: 0, rotate: -3 }}
              transition={{ duration: 0.9, delay: 0.4 }}
              className="absolute bottom-0 left-4 h-56 w-56 overflow-hidden rounded-[28px] shadow-2xl ring-1 ring-cocoa-700/10 sm:left-8 sm:h-72 sm:w-72 sm:rounded-[34px] md:h-80 md:w-80"
            >
              <CakeImage
                src={cardC.image}
                fallback={cardC.fallback}
                alt={cardC.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 60vw, 35vw"
              />
            </motion.div>

            {/* Floating chips — Sparkles chip hidden on mobile to avoid overflow */}
            <motion.div
              animate={reduce ? {} : { y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-4 top-44 z-20 hidden rotate-6 md:block"
            >
              <div className="flex items-center gap-2 rounded-full bg-cream-50 px-4 py-2 shadow-xl ring-1 ring-cocoa-700/10">
                <Sparkles size={14} className="text-blush-500" />
                <span className="text-sm font-medium text-cocoa-800">
                  Hand-piped, not printed
                </span>
              </div>
            </motion.div>

            <motion.div
              animate={reduce ? {} : { y: [0, 8, 0] }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.7,
              }}
              className="absolute left-0 bottom-16 z-20 -rotate-6 sm:-left-2 sm:bottom-24"
            >
              <div className="rounded-2xl bg-cocoa-800 px-3 py-2 text-cream-100 shadow-2xl sm:px-4 sm:py-3">
                <p className="text-[10px] uppercase tracking-[0.18em] text-cream-200/70 sm:text-xs">
                  Starting from
                </p>
                <p className="font-display text-xl font-semibold sm:text-2xl">₹950</p>
                <p className="text-[10px] text-cream-200/60 sm:text-xs">/ half kg</p>
              </div>
            </motion.div>

            <motion.div
              animate={reduce ? {} : { rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute right-2 bottom-2 z-20 h-20 w-20 sm:right-6 sm:bottom-6 sm:h-24 sm:w-24"
            >
              <svg viewBox="0 0 100 100" className="h-full w-full text-cocoa-800">
                <defs>
                  <path
                    id="circlePath"
                    d="M 50,50 m -36,0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                  />
                </defs>
                <text fontSize="10" fontFamily="var(--font-fraunces)" fontWeight="500" fill="currentColor">
                  <textPath href="#circlePath">
                    EGGLESS ✦ HAND-MADE ✦ LUDHIANA ✦ WITH LOVE ✦
                  </textPath>
                </text>
              </svg>
            </motion.div>
          </div>
        </div>
      </Container>
    </section>
  );
}

"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Instagram,
  Play,
  X,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/Badge";
import { reels, reelUrl, reelEmbedUrl, type Reel } from "@/lib/reels";
import { brand } from "@/lib/data";
import { cn } from "@/lib/utils";

const accents: Record<NonNullable<Reel["accent"]>, string> = {
  blush:
    "from-blush-300 via-blush-200 to-cream-100 text-cocoa-800",
  butter:
    "from-butter-300 via-butter-200 to-cream-100 text-cocoa-800",
  pistachio:
    "from-pistachio-300 via-pistachio-200 to-cream-100 text-cocoa-800",
  cocoa:
    "from-cocoa-700 via-cocoa-600 to-cocoa-400 text-cream-100",
};

export function Reels() {
  const scrollerRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.querySelector("[data-reel-card]") as HTMLElement | null;
    const step = (card?.offsetWidth ?? 300) + 20;
    el.scrollBy({ left: dir * step * 1.2, behavior: "smooth" });
  };

  return (
    <section className="relative py-16 md:py-24 lg:py-28">
      <Container>
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <SectionLabel>Inside the kitchen</SectionLabel>
            <Reveal>
              <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight text-cocoa-800 sm:text-4xl md:text-6xl text-balance">
                Reels from
                <br />
                <span className="italic text-blush-500">the oven.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal>
            <p className="max-w-md text-cocoa-700/80 text-pretty">
              Watch the cakes come together — sketch to slice, hand-pipes to
              finishes. Tap any tile to play the reel.
            </p>
          </Reveal>
        </div>

        {/* Scroller */}
        <div className="relative mt-14">
          {/* Nav buttons */}
          <div className="absolute -top-16 right-0 hidden gap-2 md:flex">
            <button
              aria-label="Scroll left"
              onClick={() => scroll(-1)}
              className="grid h-11 w-11 place-items-center rounded-full border border-cocoa-700/15 bg-cream-100 text-cocoa-700 transition-all hover:-translate-y-0.5 hover:bg-cocoa-700 hover:text-cream-100"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              aria-label="Scroll right"
              onClick={() => scroll(1)}
              className="grid h-11 w-11 place-items-center rounded-full border border-cocoa-700/15 bg-cream-100 text-cocoa-700 transition-all hover:-translate-y-0.5 hover:bg-cocoa-700 hover:text-cream-100"
            >
              <ChevronRight size={18} />
            </button>
          </div>

          <div
            ref={scrollerRef}
            className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {/* Spacer for inset on mobile */}
            <span className="w-1 shrink-0 md:hidden" aria-hidden />

            {reels.map((r, i) => (
              <ReelCard key={r.id} reel={r} index={i} />
            ))}

            {/* Trailing CTA card */}
            <motion.div
              data-reel-card
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="snap-start shrink-0"
            >
              <Link
                href={brand.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-[480px] w-[260px] flex-col items-start justify-between overflow-hidden rounded-[24px] bg-cocoa-800 p-6 text-cream-100 transition-all hover:-translate-y-1 hover:bg-cocoa-700 sm:h-[540px] sm:w-[300px] sm:rounded-[28px] md:w-[340px]"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-cream-100/15 transition-colors group-hover:bg-cream-100 group-hover:text-cocoa-800">
                  <Instagram size={20} strokeWidth={1.8} />
                </div>
                <div>
                  <p className="font-hand text-2xl text-blush-300">
                    seen enough?
                  </p>
                  <p className="mt-1 font-display text-2xl font-semibold leading-tight">
                    Follow the whole feed on Instagram.
                  </p>
                  <p className="mt-3 text-sm text-cream-200/70">
                    {brand.instagramHandle} · new reels every week.
                  </p>
                </div>
              </Link>
            </motion.div>
          </div>

          {/* Fade edges */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-cream-50 to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-cream-50 to-transparent" />
        </div>
      </Container>
    </section>
  );
}

function ReelCard({ reel, index }: { reel: Reel; index: number }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const accent = accents[reel.accent ?? "blush"];

  return (
    <motion.div
      data-reel-card
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: (index % 6) * 0.05 }}
      viewport={{ once: true, amount: 0.1 }}
      className="snap-start shrink-0 w-[260px] sm:w-[300px] md:w-[340px]"
    >
      <div className="relative h-[480px] w-full overflow-hidden rounded-[24px] ring-1 ring-cocoa-700/10 shadow-[0_20px_60px_-30px_rgba(61,40,23,0.3)] bg-cocoa-900 sm:h-[540px] sm:rounded-[28px]">
        {isPlaying ? (
          <>
            <iframe
              key={reel.id}
              src={reelEmbedUrl(reel.id)}
              className="absolute inset-0 h-full w-full"
              loading="lazy"
              allow="autoplay; encrypted-media; picture-in-picture; web-share"
              allowFullScreen
              scrolling="no"
              title={`Instagram reel ${index + 1}`}
            />
            <button
              aria-label="Close reel"
              onClick={() => setIsPlaying(false)}
              className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full bg-cream-50/95 text-cocoa-800 shadow-lg backdrop-blur transition-transform hover:rotate-90"
            >
              <X size={14} />
            </button>
            <Link
              href={reelUrl(reel.id)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open on Instagram"
              className="absolute right-3 bottom-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-cream-50/95 px-3 py-1.5 text-[10px] font-medium uppercase tracking-wider text-cocoa-800 shadow-lg backdrop-blur transition-transform hover:-translate-y-0.5"
              onClick={(e) => e.stopPropagation()}
            >
              <Instagram size={11} strokeWidth={2} /> Open
            </Link>
          </>
        ) : (
          <motion.button
            whileHover={{ y: -6 }}
            onClick={() => setIsPlaying(true)}
            className={cn(
              "group relative block h-full w-full text-left bg-gradient-to-br",
              accent,
            )}
            aria-label={`Play reel: ${reel.caption ?? "Latest reel"}`}
          >
            {/* dot pattern */}
            <svg
              aria-hidden
              className="absolute inset-0 h-full w-full opacity-40 mix-blend-overlay"
              viewBox="0 0 200 300"
            >
              <defs>
                <pattern
                  id={`p-${reel.id}`}
                  x="0"
                  y="0"
                  width="40"
                  height="40"
                  patternUnits="userSpaceOnUse"
                >
                  <circle cx="2" cy="2" r="1" fill="currentColor" />
                </pattern>
              </defs>
              <rect width="200" height="300" fill={`url(#p-${reel.id})`} />
            </svg>

            {/* rotating ring */}
            <motion.svg
              aria-hidden
              animate={{ rotate: 360 }}
              transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
              className="absolute -right-10 -top-10 h-44 w-44 opacity-30"
              viewBox="0 0 100 100"
            >
              <text
                fontSize="6.6"
                fontFamily="var(--font-fraunces)"
                fill="currentColor"
              >
                <textPath href={`#circle-path-${reel.id}`}>
                  EGGLESS · HAND-MADE · LUDHIANA · @thebakerspalate ·
                </textPath>
              </text>
              <defs>
                <path
                  id={`circle-path-${reel.id}`}
                  d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
                />
              </defs>
            </motion.svg>

            <div className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-cream-50/95 px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-cocoa-700">
              <Instagram size={11} strokeWidth={2} /> Reel
            </div>

            <div className="absolute left-5 right-5 bottom-5 flex items-end justify-between gap-3">
              <div className="flex-1">
                <p className="font-hand text-xl opacity-85">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <p className="mt-1 font-display text-xl font-semibold leading-tight">
                  {reel.caption ?? "Latest from the kitchen"}
                </p>
                <p className="mt-2 text-xs opacity-70">Tap to play</p>
              </div>
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-cream-50 text-cocoa-800 shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:bg-cocoa-700 group-hover:text-cream-100">
                <Play size={16} fill="currentColor" />
              </span>
            </div>
          </motion.button>
        )}
      </div>
    </motion.div>
  );
}

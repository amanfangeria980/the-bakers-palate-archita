"use client";

import { Marquee } from "@/components/ui/Marquee";

const items = [
  "100% Eggless",
  "Baked to Order",
  "Hand-Piped Detail",
  "Custom Designs",
  "Ludhiana Home Kitchen",
  "No Preservatives",
  "Made With Love",
];

export function MarqueeBanner() {
  return (
    <section className="relative border-y border-cocoa-700/10 bg-cream-100 py-5">
      <Marquee items={items} className="mask-fade-both" />
    </section>
  );
}

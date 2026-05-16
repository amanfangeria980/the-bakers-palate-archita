"use client";

import { cn } from "@/lib/utils";

type Props = {
  items: string[];
  className?: string;
  speed?: "slow" | "normal" | "fast";
};

const durations = {
  slow: "60s",
  normal: "38s",
  fast: "22s",
};

export function Marquee({ items, className, speed = "normal" }: Props) {
  return (
    <div className={cn("relative overflow-hidden", className)}>
      <div
        className="flex w-max animate-marquee gap-12"
        style={{ animationDuration: durations[speed] }}
      >
        {[...items, ...items].map((item, i) => (
          <div key={i} className="flex items-center gap-12 whitespace-nowrap">
            <span className="text-2xl font-display italic tracking-tight md:text-4xl">
              {item}
            </span>
            <span className="text-2xl text-cocoa-700/40 md:text-4xl">✦</span>
          </div>
        ))}
      </div>
    </div>
  );
}

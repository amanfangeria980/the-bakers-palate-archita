"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { CakeImage } from "@/components/ui/CakeImage";
import { cakes, categories } from "@/lib/data";
import { cn } from "@/lib/utils";

const ALL = "All";

export function CakeGrid() {
  const params = useSearchParams();
  const initial = params.get("cat") ?? ALL;
  const [active, setActive] = useState<string>(initial);

  const filtered = useMemo(() => {
    if (active === ALL) return cakes;
    return cakes.filter((c) => c.category === active);
  }, [active]);

  const tabs = [{ name: ALL, count: cakes.length }, ...categories];

  return (
    <section className="py-16">
      <Container>
        <div className="flex flex-wrap gap-2">
          {tabs.map((t) => (
            <button
              key={t.name}
              onClick={() => setActive(t.name)}
              className={cn(
                "group inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all",
                active === t.name
                  ? "border-cocoa-700 bg-cocoa-700 text-cream-100"
                  : "border-cocoa-700/15 bg-cream-100/50 text-cocoa-700 hover:border-cocoa-700/40",
              )}
            >
              {t.name}
              <span
                className={cn(
                  "rounded-full px-2 text-[10px]",
                  active === t.name
                    ? "bg-cream-100/20 text-cream-100"
                    : "bg-cocoa-700/10 text-cocoa-700/70",
                )}
              >
                {t.count}
              </span>
            </button>
          ))}
        </div>

        <motion.div
          layout
          className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((cake, i) => (
              <motion.article
                layout
                key={cake.slug}
                id={cake.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.5, delay: (i % 6) * 0.05 }}
                className={cn(
                  "group relative flex flex-col overflow-hidden rounded-[28px] bg-cream-100 ring-1 ring-cocoa-700/10",
                  i % 5 === 2 && "sm:row-span-2",
                )}
              >
                <div
                  className={cn(
                    "relative w-full overflow-hidden aspect-[4/5]",
                    // Only enable the tall-portrait aspect on >=sm where the
                    // 2-row span actually applies; on mobile it would be huge.
                    i % 5 === 2 && "sm:aspect-[3/5]",
                  )}
                >
                  <CakeImage
                    src={cake.image}
                    fallback={cake.fallback}
                    alt={cake.name}
                    fill
                    className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                    sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-cocoa-900/55 via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full bg-cream-50/95 px-3 py-1 text-xs font-medium uppercase tracking-wider text-cocoa-700">
                    {cake.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between gap-3 p-6">
                  <div>
                    <h3 className="font-display text-2xl font-semibold leading-tight text-cocoa-800">
                      {cake.name}
                    </h3>
                    <p className="mt-1.5 font-hand text-base text-blush-500">
                      {cake.flavour}
                    </p>
                    <p className="mt-2 text-sm text-cocoa-700/80 text-pretty">
                      {cake.description}
                    </p>
                  </div>
                  <div className="flex items-end justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {cake.tags.map((t) => (
                        <span
                          key={t}
                          className="rounded-full bg-cocoa-700/5 px-2.5 py-1 text-[11px] text-cocoa-700/75"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <Link
                      href={`/order?cake=${encodeURIComponent(cake.name)}`}
                      aria-label={`Order ${cake.name}`}
                      className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-cocoa-700 text-cream-100 transition-transform duration-300 group-hover:rotate-45"
                    >
                      <ArrowUpRight size={16} />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="rounded-3xl border border-dashed border-cocoa-700/20 p-12 text-center">
            <p className="font-display text-2xl text-cocoa-700">
              No cakes in this category — yet.
            </p>
            <p className="mt-2 text-cocoa-700/70">
              DM me; I&apos;ll happily create one for you.
            </p>
          </div>
        )}
      </Container>
    </section>
  );
}

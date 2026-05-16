"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
};

export function PageHeader({ eyebrow, title, description, align = "left" }: Props) {
  return (
    <section className="relative overflow-hidden pt-36 pb-16 md:pt-44">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-20 top-32 h-72 w-72 rounded-full bg-blush-200/60 blur-3xl" />
        <div className="absolute right-0 top-20 h-80 w-80 rounded-full bg-butter-200/40 blur-3xl" />
      </div>

      <Container className="relative">
        <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-xs font-medium uppercase tracking-[0.2em] text-cocoa-600"
          >
            {eyebrow}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="mt-4 font-display text-4xl font-semibold leading-[0.98] tracking-tight text-cocoa-800 sm:text-5xl md:text-7xl text-balance"
          >
            {title}
          </motion.h1>
          {description && (
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="mt-6 max-w-2xl text-cocoa-700/80 md:text-lg text-pretty"
            >
              {description}
            </motion.p>
          )}
        </div>
      </Container>
    </section>
  );
}

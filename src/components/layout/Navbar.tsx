"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Instagram } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { brand } from "@/lib/data";

const nav = [
  { href: "/", label: "Home" },
  { href: "/cakes", label: "Cakes" },
  { href: "/about", label: "About" },
  { href: "/order", label: "Order" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled ? "py-2" : "py-4",
        )}
      >
        <div
          className={cn(
            "mx-auto flex w-full max-w-7xl items-center justify-between gap-6 px-5 sm:px-8 lg:px-12",
          )}
        >
          <div
            className={cn(
              "flex w-full items-center justify-between gap-6 rounded-full border px-4 py-2 backdrop-blur-md transition-all duration-500",
              scrolled
                ? "border-cocoa-700/15 bg-cream-50/90 shadow-[0_10px_40px_-20px_rgba(61,40,23,0.25)]"
                : "border-transparent bg-cream-50/40",
            )}
          >
            <Link href="/" className="flex items-center gap-2 pl-2">
              <Logo />
              <div className="hidden sm:flex flex-col leading-none">
                <span className="font-display text-lg font-semibold tracking-tight text-cocoa-800">
                  The Baker&apos;s Palate
                </span>
                <span className="font-hand text-sm text-blush-500 -mt-0.5">
                  by Archita
                </span>
              </div>
            </Link>

            <nav className="hidden items-center gap-1 lg:flex">
              {nav.map((n) => (
                <Link
                  key={n.href}
                  href={n.href}
                  className="group relative rounded-full px-4 py-2 text-sm font-medium text-cocoa-700 transition-colors hover:text-cocoa-900"
                >
                  <span className="relative z-10">{n.label}</span>
                  <span className="absolute inset-0 -z-0 scale-90 rounded-full bg-cocoa-700/0 opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:bg-cocoa-700/5 group-hover:opacity-100" />
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <Link
                href={brand.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="hidden h-10 w-10 place-items-center rounded-full border border-cocoa-700/15 text-cocoa-700 transition-colors hover:bg-cocoa-700 hover:text-cream-100 sm:grid"
              >
                <Instagram size={16} strokeWidth={1.8} />
              </Link>
              <div className="hidden lg:block">
                <Button href="/order" variant="primary">
                  Place an order
                </Button>
              </div>
              <button
                aria-label="Open menu"
                onClick={() => setOpen(true)}
                className="grid h-11 w-11 place-items-center rounded-full bg-cocoa-700 text-cream-100 lg:hidden"
              >
                <Menu size={18} />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-cocoa-800/40 backdrop-blur-sm lg:hidden"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="absolute right-0 top-0 flex h-full w-[85%] max-w-sm flex-col bg-cream-50 p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Logo />
                  <span className="font-display text-lg font-semibold text-cocoa-800">
                    Baker&apos;s Palate
                  </span>
                </div>
                <button
                  aria-label="Close menu"
                  onClick={() => setOpen(false)}
                  className="grid h-10 w-10 place-items-center rounded-full bg-cocoa-700 text-cream-100"
                >
                  <X size={18} />
                </button>
              </div>

              <nav className="mt-12 flex flex-col gap-1">
                {nav.map((n, i) => (
                  <motion.div
                    key={n.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.06 }}
                  >
                    <Link
                      href={n.href}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline justify-between border-b border-cocoa-700/10 py-4 font-display text-3xl text-cocoa-800"
                    >
                      <span>{n.label}</span>
                      <span className="text-xs text-cocoa-700/50">
                        0{i + 1}
                      </span>
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <div className="mt-auto flex flex-col gap-3">
                <Button href="/order" variant="primary">
                  Place an order
                </Button>
                <Link
                  href={brand.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-cocoa-700/15 px-4 py-3 text-sm text-cocoa-700"
                >
                  <Instagram size={16} /> {brand.instagramHandle}
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Logo() {
  return (
    <span className="relative grid h-10 w-10 place-items-center rounded-full bg-cocoa-700 text-cream-100">
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M5 19h14M6 19V11c0-1.5 1-3 3-3M18 19V11c0-1.5-1-3-3-3M9 8V6.5a3 3 0 016 0V8" strokeLinecap="round" />
        <circle cx="12" cy="5" r="0.8" fill="currentColor" />
      </svg>
    </span>
  );
}

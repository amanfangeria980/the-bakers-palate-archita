"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "light";

type Props = {
  href?: string;
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
  withArrow?: boolean;
  external?: boolean;
  onClick?: () => void;
  type?: "button" | "submit";
};

const styles: Record<Variant, string> = {
  primary:
    "bg-cocoa-700 text-cream-100 hover:bg-cocoa-800 border-cocoa-700",
  secondary:
    "bg-blush-300 text-cocoa-800 hover:bg-blush-400 border-blush-300",
  light:
    "bg-cream-100 text-cocoa-800 hover:bg-cream-200 border-cocoa-700/10",
  ghost:
    "bg-transparent text-cocoa-800 hover:bg-cocoa-700/5 border-cocoa-700/20",
};

export function Button({
  href,
  variant = "primary",
  className,
  children,
  withArrow = true,
  external = false,
  onClick,
  type = "button",
}: Props) {
  const base =
    "group inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-medium tracking-tight transition-colors duration-300";

  const content = (
    <>
      <span>{children}</span>
      {withArrow && (
        <span className="relative ml-1 grid h-6 w-6 place-items-center overflow-hidden rounded-full bg-white/15">
          <ArrowUpRight
            size={14}
            strokeWidth={2.2}
            className="transition-transform duration-300 group-hover:-translate-y-3 group-hover:translate-x-3"
          />
          <ArrowUpRight
            size={14}
            strokeWidth={2.2}
            aria-hidden
            className="absolute -translate-x-3 translate-y-3 transition-transform duration-300 group-hover:translate-x-0 group-hover:translate-y-0"
          />
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} className="inline-block">
        <Link
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          className={cn(base, styles[variant], className)}
        >
          {content}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      className={cn(base, styles[variant], className)}
    >
      {content}
    </motion.button>
  );
}

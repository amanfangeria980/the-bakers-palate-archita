import Link from "next/link";
import { Instagram, Mail, MapPin, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { brand } from "@/lib/data";

const linkGroups = [
  {
    title: "Explore",
    links: [
      { label: "Cake gallery", href: "/cakes" },
      { label: "About Archita", href: "/about" },
      { label: "Custom order", href: "/order" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Categories",
    links: [
      { label: "Signature", href: "/cakes?cat=Signature" },
      { label: "Wedding", href: "/cakes?cat=Wedding" },
      { label: "Birthday", href: "/cakes?cat=Birthday" },
      { label: "Theme & Fondant", href: "/cakes?cat=Theme" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden bg-cocoa-800 text-cream-100">
      <div className="absolute inset-0 noise" />
      <div className="absolute -left-32 -top-32 h-72 w-72 rounded-full bg-blush-400/15 blur-3xl" />
      <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-butter-300/10 blur-3xl" />

      <Container className="relative z-10 py-14 md:py-20">
        <div className="grid gap-14 lg:grid-cols-[1.4fr,1fr,1fr,1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-cream-100 text-cocoa-800">
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M5 19h14M6 19V11c0-1.5 1-3 3-3M18 19V11c0-1.5-1-3-3-3M9 8V6.5a3 3 0 016 0V8" strokeLinecap="round" />
                  <circle cx="12" cy="5" r="0.8" fill="currentColor" />
                </svg>
              </span>
              <div>
                <p className="font-display text-2xl font-semibold tracking-tight">
                  The Baker&apos;s Palate
                </p>
                <p className="font-hand text-lg text-blush-300 -mt-1">
                  by Archita Jain
                </p>
              </div>
            </div>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-cream-200/80">
              A home-baked cake studio in Ludhiana, Punjab. 100% eggless, baked
              to order, finished by hand and made for the people you love.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={brand.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-cream-100/15 px-4 py-2 text-sm transition-colors hover:bg-cream-100 hover:text-cocoa-800"
              >
                <Instagram size={14} /> {brand.instagramHandle}
              </Link>
              <a
                href={`mailto:${brand.email}`}
                className="group inline-flex items-center gap-2 rounded-full border border-cream-100/15 px-4 py-2 text-sm transition-colors hover:bg-cream-100 hover:text-cocoa-800"
              >
                <Mail size={14} /> {brand.email}
              </a>
            </div>
          </div>

          {linkGroups.map((g) => (
            <div key={g.title}>
              <p className="text-xs uppercase tracking-[0.18em] text-cream-200/60">
                {g.title}
              </p>
              <ul className="mt-5 space-y-3">
                {g.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="group inline-flex items-center gap-2 text-cream-100/90 transition-colors hover:text-cream-100"
                    >
                      <span className="h-px w-0 bg-cream-100 transition-all duration-300 group-hover:w-4" />
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-cream-200/60">
              Find me
            </p>
            <ul className="mt-5 space-y-4 text-sm text-cream-200/90">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="mt-0.5 shrink-0 text-blush-300" />
                {brand.city}
              </li>
              <li className="flex items-start gap-3">
                <MessageCircle
                  size={16}
                  className="mt-0.5 shrink-0 text-blush-300"
                />
                DM on Instagram to order
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start gap-4 border-t border-cream-100/10 pt-8 text-xs text-cream-200/60 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} The Baker&apos;s Palate. All cakes baked with love.</p>
          <p className="font-hand text-base text-cream-200/80">
            Place orders 2–3 days in advance, please ♡
          </p>
        </div>
      </Container>

      <div className="relative pb-8">
        <h2 className="select-none px-4 text-center font-display text-[18vw] font-semibold leading-[0.85] tracking-tighter text-cream-100/[0.06] md:text-[14vw]">
          THE BAKER&apos;S PALATE
        </h2>
      </div>
    </footer>
  );
}

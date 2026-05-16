import Link from "next/link";
import {
  Instagram,
  Mail,
  MessageCircle,
  MapPin,
  Clock,
  Phone,
} from "lucide-react";
import { PageHeader } from "@/components/sections/PageHeader";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { brand } from "@/lib/data";

export const metadata = {
  title: "Contact | The Baker's Palate",
  description:
    "Get in touch with Archita Jain — DM on Instagram, email, or send a custom order request.",
};

const cards = [
  {
    icon: Instagram,
    title: "Instagram",
    primary: brand.instagramHandle,
    secondary: "Fastest way to reach me. I check DMs all day.",
    cta: { label: "Open in Instagram", href: brand.instagram, external: true },
    accent: "bg-blush-200",
  },
  {
    icon: Mail,
    title: "Email",
    primary: brand.email,
    secondary: "Best for wedding briefs and corporate orders.",
    cta: { label: "Compose email", href: `mailto:${brand.email}`, external: false },
    accent: "bg-butter-200",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    primary: brand.whatsappNumber,
    secondary: "Ping me here once we've finalised the design.",
    cta: { label: "Save number", href: "#", external: false },
    accent: "bg-pistachio-200",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title={
          <>
            Say hi.
            <br />
            <span className="italic text-blush-500">I bake with cake-people.</span>
          </>
        }
        description="Three ways to reach me — pick whichever feels easiest. I reply within a day, usually faster."
      />

      <Container className="pb-16">
        <div className="grid gap-5 md:grid-cols-3">
          {cards.map((c) => {
            const Icon = c.icon;
            return (
              <Reveal key={c.title}>
                <div className="group flex h-full flex-col gap-5 rounded-3xl bg-cream-100/70 p-6 ring-1 ring-cocoa-700/10 transition-all duration-500 hover:-translate-y-1 hover:bg-cream-100 hover:shadow-xl">
                  <div
                    className={`grid h-14 w-14 place-items-center rounded-2xl ${c.accent} text-cocoa-800 transition-transform duration-300 group-hover:-rotate-6`}
                  >
                    <Icon size={22} strokeWidth={1.6} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-cocoa-700/60">
                      {c.title}
                    </p>
                    <p className="mt-1 font-display text-2xl font-semibold text-cocoa-800">
                      {c.primary}
                    </p>
                    <p className="mt-3 text-sm text-cocoa-700/80 text-pretty">
                      {c.secondary}
                    </p>
                  </div>
                  <div className="mt-auto pt-2">
                    <Button
                      href={c.cta.href}
                      external={c.cta.external}
                      variant="ghost"
                    >
                      {c.cta.label}
                    </Button>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>

      {/* Visit / hours */}
      <section className="py-12 md:py-16 lg:py-20">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2">
            <Reveal>
              <div className="relative h-full min-h-[360px] overflow-hidden rounded-[36px] bg-cocoa-800 p-10 text-cream-100">
                <div className="absolute inset-0 noise" />
                <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blush-400/20 blur-3xl" />
                <div className="relative">
                  <p className="font-hand text-2xl text-blush-300">
                    pickup details
                  </p>
                  <h2 className="mt-2 font-display text-4xl font-semibold leading-tight md:text-5xl text-balance">
                    Ludhiana,
                    <br />
                    <span className="italic">come say hi.</span>
                  </h2>
                  <div className="mt-8 space-y-4">
                    <Row icon={MapPin} title="Pickup">
                      Home kitchen — exact address shared once your order is
                      confirmed. Local Ludhiana drop-off available on request.
                    </Row>
                    <Row icon={Clock} title="Pickup hours">
                      11am – 7pm · Mon–Sat (slots confirmed with your order)
                    </Row>
                    <Row icon={Phone} title="Best to reach me">
                      Instagram DM during the day · WhatsApp for confirmed
                      orders
                    </Row>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="relative h-full min-h-[360px] overflow-hidden rounded-[36px]">
                <iframe
                  title="Ludhiana, Punjab map"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=75.78%2C30.85%2C75.92%2C30.95&amp;layer=mapnik&amp;marker=30.901,75.857"
                  className="h-full min-h-[360px] w-full grayscale"
                  loading="lazy"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-blush-200/30 via-transparent to-butter-200/30 mix-blend-multiply" />
                <div className="absolute left-6 top-6 inline-flex items-center gap-2 rounded-full bg-cream-50 px-4 py-2 shadow-lg">
                  <MapPin size={14} className="text-blush-500" />
                  <span className="text-sm font-medium text-cocoa-800">
                    {brand.city}
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="pb-24">
        <Container>
          <div className="overflow-hidden rounded-[36px] bg-cream-100/70 p-10 ring-1 ring-cocoa-700/10 md:p-14">
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div>
                <p className="font-hand text-2xl text-blush-500">
                  ready to start?
                </p>
                <h3 className="mt-1 font-display text-3xl font-semibold text-cocoa-800 md:text-4xl text-balance">
                  Place your custom order in 3 minutes.
                </h3>
              </div>
              <div className="flex flex-wrap gap-3">
                <Button href="/order" variant="primary">
                  Start an order
                </Button>
                <Button
                  href={brand.instagram}
                  external
                  variant="ghost"
                  withArrow={false}
                >
                  <Instagram size={16} className="mr-1" />
                  DM me instead
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

function Row({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-cream-100/15">
        <Icon size={14} className="text-blush-300" />
      </span>
      <div>
        <p className="text-sm uppercase tracking-wider text-cream-200/60">
          {title}
        </p>
        <p className="mt-1 text-cream-100/90 text-pretty">{children}</p>
      </div>
    </div>
  );
}

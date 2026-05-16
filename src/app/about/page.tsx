import Image from "next/image";
import { Heart, Leaf, Sparkles, Award } from "lucide-react";
import { PageHeader } from "@/components/sections/PageHeader";
import { Container } from "@/components/ui/Container";
import { Reveal, RevealStagger, revealChild } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/Badge";
import { CTA } from "@/components/sections/CTA";
import { Testimonials } from "@/components/sections/Testimonials";

export const metadata = {
  title: "About Archita | The Baker's Palate",
  description:
    "Meet Archita Jain — home-baker, eggless-cake obsessive, founder of The Baker's Palate in Ludhiana.",
};

const values = [
  {
    icon: Leaf,
    title: "Eggless. Always.",
    body:
      "Not a marketing line — a personal rule. Every recipe is built from the ground up to be soft, moist and proud of being eggless.",
  },
  {
    icon: Heart,
    title: "Home kitchen, not factory",
    body:
      "I bake in small batches from my own kitchen in Ludhiana. You get the same cake I'd make for my family.",
  },
  {
    icon: Sparkles,
    title: "Detail over decoration",
    body:
      "A wobbly fondant flower is just decoration. A hand-piped petal that matches your wedding palette? That's detail.",
  },
  {
    icon: Award,
    title: "Your cake, on time",
    body:
      "One baker, fixed slots, no over-promising. If I take your order, you can plan around it.",
  },
];

const chapters = [
  {
    label: "Chapter 01",
    title: "The cake that started it all",
    body:
      "A single birthday cake baked for someone I loved. People asked for the recipe. Then they asked if I'd bake them one too.",
  },
  {
    label: "Chapter 02",
    title: "Quietly perfecting eggless",
    body:
      "Recipe after recipe, rebuilt from the ground up — no eggs, no shortcuts. Pillowy sponges, structured creams, frostings that don't slide.",
  },
  {
    label: "Chapter 03",
    title: "Word of mouth, one referral at a time",
    body:
      "A friend tells a friend. A birthday becomes an anniversary. A first cake becomes a Tuesday-afternoon habit. The little book of regulars opens.",
  },
  {
    label: "Chapter 04",
    title: "TBP turns one — and just getting started",
    body:
      "Custom cakes, tier weddings, fondant art, donuts and brownies for the in-betweens. Still one baker. Still one oven that knows me.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title={
          <>
            Hi, I&apos;m Archita.
            <br />
            <span className="italic text-blush-500">
              I bake softer eggless cakes.
            </span>
          </>
        }
        description="The Baker's Palate is a one-baker home kitchen in Ludhiana, Punjab. This is the long version of why."
      />

      {/* Portrait */}
      <Container className="pb-16">
        <Reveal>
          <div className="relative">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[40px] ring-1 ring-cocoa-700/10 md:aspect-[3/2]">
              <Image
                src="/portraits/archita-jain.jpg"
                alt="Archita Jain with The Baker's Palate hand-drawn chalkboard sign"
                fill
                className="object-cover object-[center_25%] md:object-[55%_30%]"
                sizes="(max-width: 1024px) 100vw, 1200px"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-cocoa-900/55 via-cocoa-900/5 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4 text-cream-100 md:bottom-10 md:left-10">
                <div>
                  <p className="font-hand text-2xl text-blush-200">
                    a portrait of
                  </p>
                  <p className="font-display text-4xl font-semibold md:text-6xl">
                    Archita Jain
                  </p>
                  <p className="mt-2 text-cream-100/80">
                    Home-baker · Ludhiana, Punjab
                  </p>
                </div>
              </div>
            </div>

            {/* Secondary floating portrait */}
            <Reveal delay={0.2}>
              <div className="absolute -bottom-12 right-4 hidden h-56 w-44 overflow-hidden rounded-[28px] ring-4 ring-cream-50 shadow-2xl md:block">
                <Image
                  src="/portraits/archita-tbp-anniversary.jpg"
                  alt="Archita lighting a candle on the TBP anniversary cupcake tower"
                  fill
                  className="object-cover object-[center_25%]"
                  sizes="200px"
                />
              </div>
            </Reveal>
          </div>
        </Reveal>
      </Container>

      {/* Story */}
      <section className="py-12 md:py-16 md:pt-32">
        <Container>
          <div className="grid gap-8 md:gap-14 lg:grid-cols-[1fr,1.6fr]">
            <div>
              <SectionLabel>The story</SectionLabel>
              <Reveal>
                <h2 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-cocoa-800 md:text-5xl text-balance">
                  Built one cake, one regular, one referral at a time.
                </h2>
              </Reveal>
            </div>
            <div className="space-y-6 text-cocoa-700/85 md:text-lg text-pretty">
              <Reveal>
                <p>
                  Growing up, eggless cakes had a reputation. Dense. Rubbery.
                  A little sad. The kind of dessert that came with an apology.
                  I never accepted that — and I spent years quietly chasing a
                  better version in my own kitchen.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <p>
                  The Baker&apos;s Palate started with a single homemade cake
                  for someone I love. It grew because people came back. They
                  told a friend. Then their friend told someone at work. Today
                  it&apos;s a small but stubbornly protected home kitchen in
                  Ludhiana, baking for first birthdays, silver anniversaries,
                  Holi, Mother&apos;s Day and a whole lot of ordinary Tuesdays.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <p>
                  I still bake everything myself. I&apos;ll always tell you
                  honestly if a design needs more days or a different
                  technique. I&apos;ll pack your cake like it&apos;s mine. And
                  I&apos;ll text you the morning of, just to make sure
                  everything is perfect.
                </p>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* Values */}
      <section className="bg-cream-100 py-14 md:py-20 lg:py-24">
        <Container>
          <div className="text-center">
            <SectionLabel className="justify-center">What I stand for</SectionLabel>
            <Reveal>
              <h2 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-cocoa-800 md:text-5xl text-balance">
                Four things I never compromise on.
              </h2>
            </Reveal>
          </div>

          <RevealStagger className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {values.map((v) => {
              const Icon = v.icon;
              return (
                <div
                  key={v.title}
                  className="group flex flex-col gap-4 rounded-3xl bg-cream-50 p-6 ring-1 ring-cocoa-700/10 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="grid h-14 w-14 place-items-center rounded-2xl bg-blush-200 text-cocoa-700 transition-colors duration-300 group-hover:bg-cocoa-700 group-hover:text-cream-100">
                    <Icon size={22} strokeWidth={1.6} />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-cocoa-800">
                    {v.title}
                  </h3>
                  <p className="text-sm text-cocoa-700/80 text-pretty">
                    {v.body}
                  </p>
                </div>
              );
            })}
          </RevealStagger>
        </Container>
      </section>

      {/* Chapters (timeline) */}
      <section className="py-14 md:py-20 lg:py-24">
        <Container>
          <div className="grid gap-8 md:gap-12 md:grid-cols-[1fr,2fr]">
            <div>
              <SectionLabel>The chapters</SectionLabel>
              <Reveal>
                <h2 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-cocoa-800 md:text-5xl text-balance">
                  Built
                  <br />
                  <span className="italic text-blush-500">slow & steady.</span>
                </h2>
              </Reveal>
            </div>

            <div className="relative space-y-10 border-l border-cocoa-700/15 pl-6 md:space-y-12 md:pl-8">
              {chapters.map((t, i) => (
                <Reveal key={t.label} delay={i * 0.05}>
                  <div className="relative">
                    <span className="absolute -left-[37px] top-1.5 grid h-4 w-4 place-items-center rounded-full bg-blush-300 ring-4 ring-cream-50" />
                    <p className="font-hand text-2xl text-blush-500">
                      {t.label}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-semibold text-cocoa-800">
                      {t.title}
                    </h3>
                    <p className="mt-2 max-w-2xl text-cocoa-700/80 text-pretty">
                      {t.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <Testimonials />
      <CTA />
    </>
  );
}

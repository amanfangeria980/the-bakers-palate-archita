import { Hero } from "@/components/sections/Hero";
import { MarqueeBanner } from "@/components/sections/MarqueeBanner";
import { About } from "@/components/sections/About";
import { Featured } from "@/components/sections/Featured";
import { Reels } from "@/components/sections/Reels";
import { Categories } from "@/components/sections/Categories";
import { Process } from "@/components/sections/Process";
import { Testimonials } from "@/components/sections/Testimonials";
import { FAQ } from "@/components/sections/FAQ";
import { CTA } from "@/components/sections/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <MarqueeBanner />
      <About />
      <Featured />
      <Reels />
      <Categories />
      <Process />
      <Testimonials />
      <FAQ />
      <CTA />
    </>
  );
}

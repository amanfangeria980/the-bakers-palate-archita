import { Suspense } from "react";
import { PageHeader } from "@/components/sections/PageHeader";
import { CakeGrid } from "@/components/sections/CakeGrid";
import { CTA } from "@/components/sections/CTA";

export const metadata = {
  title: "The Cake Gallery | The Baker's Palate",
  description:
    "Browse signature, wedding, birthday, theme and seasonal cakes — all 100% eggless and fully customisable.",
};

export default function CakesPage() {
  return (
    <>
      <PageHeader
        eyebrow="The Gallery"
        title={
          <>
            Every cake,
            <br />
            <span className="italic text-blush-500">crafted from scratch.</span>
          </>
        }
        description="A rolling archive of bakes from my kitchen. Filter by category, save a favourite, and DM me your spin on it."
      />
      <Suspense fallback={<div className="h-96" />}>
        <CakeGrid />
      </Suspense>
      <CTA />
    </>
  );
}

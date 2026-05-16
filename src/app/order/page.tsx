import { Suspense } from "react";
import { PageHeader } from "@/components/sections/PageHeader";
import { OrderForm } from "@/components/sections/OrderForm";
import { FAQ } from "@/components/sections/FAQ";

export const metadata = {
  title: "Place an Order | The Baker's Palate",
  description:
    "Start a custom eggless cake order with Archita. Share your date, flavour and vibe — get a sketch + quote within a day.",
};

export default function OrderPage() {
  return (
    <>
      <PageHeader
        eyebrow="Custom orders"
        title={
          <>
            Tell me about
            <br />
            <span className="italic text-blush-500">your occasion.</span>
          </>
        }
        description="Fill in the form below and I'll come back with a sketch, a quote and a timeline within 24 hours. You can also DM the same info on Instagram."
      />
      <Suspense fallback={<div className="h-96" />}>
        <OrderForm />
      </Suspense>
      <FAQ />
    </>
  );
}

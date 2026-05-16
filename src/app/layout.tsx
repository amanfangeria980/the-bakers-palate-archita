import type { Metadata } from "next";
import { Fraunces, Inter, Caveat } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["opsz", "SOFT"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Baker's Palate — 100% Eggless Custom Cakes by Archita Jain | Ludhiana",
  description:
    "Hand-crafted, 100% eggless custom cakes baked by Archita Jain in Ludhiana. Weddings, birthdays, fondant art, signature bakes and more.",
  openGraph: {
    title: "The Baker's Palate — 100% Eggless Custom Cakes",
    description: "Hand-crafted, 100% eggless custom cakes by Archita Jain in Ludhiana.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable} ${caveat.variable}`}>
      <body className="font-sans bg-cream-50 text-cocoa-800 min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

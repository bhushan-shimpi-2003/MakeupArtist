import type { Metadata } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import "./globals.css";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ayesha Juthani | Luxury Bridal Makeup Artist",
  description:
    "Ayesha Juthani is a luxury bridal makeup artist specialising in bridal, engagement, reception, and editorial makeup. Crafting looks as unique as you.",
  keywords: [
    "bridal makeup artist",
    "luxury makeup artist",
    "Ayesha Juthani",
    "Indian bridal makeup",
    "engagement makeup",
    "reception makeup",
    "editorial makeup",
  ],
  openGraph: {
    title: "Ayesha Juthani | Luxury Bridal Makeup Artist",
    description:
      "Crafting looks as unique as you. Luxury bridal makeup artistry by Ayesha Juthani.",
    url: "https://ayeshajuthani.com",
    siteName: "Ayesha Juthani",
    type: "website",
    images: [
      {
        url: "/images/hero-bride.jpg",
        width: 1200,
        height: 630,
        alt: "Ayesha Juthani Luxury Bridal Makeup Artist",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ayesha Juthani | Luxury Bridal Makeup Artist",
    description:
      "Crafting looks as unique as you. Luxury bridal makeup artistry by Ayesha Juthani.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${montserrat.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="min-h-full antialiased bg-[#FAF7F2] text-[#1A1008]" style={{ fontFamily: "var(--font-montserrat)" }}>
        {children}
        <FloatingWhatsApp />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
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
    "bridal makeup",
    "engagement makeup",
    "reception makeup",
    "Indian bridal makeup",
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
        url: "https://images.unsplash.com/photo-1614086138734-f76a50acf7a0?w=1200&h=630&fit=crop",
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
      <body className="min-h-full antialiased" style={{ fontFamily: "var(--font-montserrat)" }}>
        {children}
      </body>
    </html>
  );
}
